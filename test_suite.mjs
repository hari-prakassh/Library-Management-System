const BASE_URL = 'http://localhost:3000';

async function runTests() {
  console.log('🧪 Starting Monolithic LMS Automated Test Suite...\n');

  try {
    // 1. Health Check
    console.log('1. Testing /api/health...');
    const healthRes = await fetch(`${BASE_URL}/api/health`);
    const health = await healthRes.json();
    console.log('   Status:', health.status, '| App:', health.app);
    if (health.status !== 'healthy') throw new Error('Health check failed');

    // 2. Dashboard KPIs
    console.log('2. Testing /api/stats/dashboard...');
    const statsRes = await fetch(`${BASE_URL}/api/stats/dashboard`);
    const stats = await statsRes.json();
    console.log('   KPIs:', JSON.stringify(stats.data.kpis, null, 2));

    // 3. Books List
    console.log('3. Testing /api/books...');
    const booksRes = await fetch(`${BASE_URL}/api/books`);
    const books = await booksRes.json();
    console.log(`   Fetched ${books.data.length} books across categories:`, books.categories);

    // 4. Members List
    console.log('4. Testing /api/members...');
    const membersRes = await fetch(`${BASE_URL}/api/members`);
    const members = await membersRes.json();
    console.log(`   Fetched ${members.data.length} members.`);

    // 5. Test Book Issue Flow
    console.log('5. Testing Circulation Issue Flow...');
    const availableBook = books.data.find(b => b.copies_available > 0);
    // Find member without an active loan for this book
    const loansRes = await fetch(`${BASE_URL}/api/circulation?status=active`);
    const activeLoans = await loansRes.json();
    const borrowedMemberIds = new Set(activeLoans.data.filter(l => l.book_id === availableBook.id).map(l => l.member_id));
    const activeMember = members.data.find(m => m.status === 'active' && !borrowedMemberIds.has(m.id));
    console.log(`   Issuing "${availableBook.title}" (ID: ${availableBook.id}) to ${activeMember.name} (ID: ${activeMember.id})...`);

    const issueRes = await fetch(`${BASE_URL}/api/circulation/issue`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        book_id: availableBook.id,
        member_id: activeMember.id,
        custom_due_date: '2026-09-15',
        notes: 'Automated integration test loan'
      })
    });
    const issueData = await issueRes.json();
    console.log('   Issue result:', issueData.message, '| Loan ID:', issueData.data?.id);
    if (!issueData.success) throw new Error('Issue flow failed: ' + issueData.message);

    // 6. Test Book Return Flow
    console.log('6. Testing Circulation Return Flow...');
    const returnRes = await fetch(`${BASE_URL}/api/circulation/return`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        loan_id: issueData.data.id,
        pay_fine_now: true
      })
    });
    const returnData = await returnRes.json();
    console.log('   Return result:', returnData.message, '| Status:', returnData.data?.fine_status);
    if (!returnData.success) throw new Error('Return flow failed: ' + returnData.message);

    // 7. Test Fines Ledger & Payment
    console.log('7. Testing /api/fines...');
    const finesRes = await fetch(`${BASE_URL}/api/fines`);
    const finesData = await finesRes.json();
    console.log(`   Found ${finesData.data.length} fine records. Total assessed: $${finesData.summary.total_assessed}`);

    // 8. Test Frontend Static Asset Delivery
    console.log('8. Testing Frontend Static Delivery (/) ...');
    const htmlRes = await fetch(`${BASE_URL}/`);
    const htmlText = await htmlRes.text();
    console.log(`   HTML response status: ${htmlRes.status}, Content Length: ${htmlText.length} bytes`);
    if (!htmlText.includes('id="root"')) {
      throw new Error('Static frontend index.html not served correctly!');
    }

    console.log('\n======================================================');
    console.log('🎉 ALL INTEGRATION TESTS PASSED WITH 100% SUCCESS!');
    console.log('======================================================');
  } catch (err) {
    console.error('❌ Test suite failed:', err);
    process.exit(1);
  }
}

runTests();

import test from 'node:test';
import assert from 'node:assert/strict';
import { toPartner, toReferrals } from './partner-me.ts';

test('partner-me: maps the OS /me response to the dashboard shape', () => {
  const p = toPartner({
    partner: { partnerCode: 'BWP-0001', companyName: 'Marina Homes', contactName: 'Sara' },
    payouts: [
      { id: 7, payoutNo: 'PO-7', amountAed: 1000, totalAed: 1050, status: 'Paid', payoutDate: '2026-12-01' },
      { id: 8, payoutNo: 'PO-8', amountAed: 500, status: 'Pending Dual-Owner Approval', createdAt: '2026-12-10' },
      { id: 9, payoutNo: 'PO-9', amountAed: 900, status: 'Cancelled' },
    ],
  });
  assert.deepEqual(p, {
    code: 'BWP-0001',
    agencyName: 'Marina Homes',
    contactName: 'Sara',
    payouts: [
      { id: '7', ref: 'PO-7', amountAed: 1050, status: 'paid', date: '2026-12-01' },
      { id: '8', ref: 'PO-8', amountAed: 500, status: 'pending', date: '2026-12-10' },
    ],
  });
});

test('partner-me: missing payouts or partner never throws', () => {
  assert.deepEqual(toPartner({ partner: { partnerCode: 'X' } })?.payouts, []);
  assert.equal(toPartner({}), null);
  assert.equal(toReferrals({}), null);
  assert.equal(toReferrals({ referrals: [] })?.length, 0);
});

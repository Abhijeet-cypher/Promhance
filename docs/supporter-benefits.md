# Supporter benefits

Give individual registered users unlimited enhancements (including Detail
Mode), quick-action refinements and Deep Research at no extra charge.

## Activate

1. Run `supabase/migrations/20261216000000_user_benefits.sql` in the Supabase SQL
   Editor for the same database the app uses.
2. Deploy the updated app.
3. Sign in with an account listed in `ADMIN_EMAILS` and open **Admin → Users**.
4. Search for the user's email and select **Grant unlimited**. Only accounts you
   select receive the gift; it is never automatically granted to all subscribers.

After reloading, the recipient sees **Supporter benefit** in the enhancer and
on their profile, with unlimited usage instead of an enhancement allowance.
There is no checkout step or additional payment.

## Grant and revoke

The gift lasts until an admin selects **Revoke gift**. It is attached to the
user's account, independent of their subscription. It continues if their paid
subscription ends or their plan changes, until explicitly revoked.

Granting or revoking never changes the plan, price, renewal, cancellation or
PayPal subscription. Revocation restores the current plan's limits on the
next server request, including on other server instances. Existing monthly
counters are preserved; gifted requests do not consume quota. Normal prompt
history and admin activity statistics still work.

The existing generous request-abuse guard remains in place. Unlimited usage
removes the monthly enhancement, refinement and research caps.

## Storage and checks

`user_benefits` stores the selected account, the benefit flag, and the last
admin and time that changed it. RLS is enabled and public, anonymous and
authenticated clients have no table privileges. Only the service role can
access it; the admin route checks `ADMIN_EMAILS` before every read or write.

`lib/user-benefits.ts` reads the gift separately from the cached billing plan.
Missing or unavailable benefit storage never grants unlimited access. If the
migration has not been applied, the admin user list still loads, with benefit
controls marked unavailable.

Run `npm run test:benefits`, `npm run lint` and `npx tsc --noEmit` to verify the
implementation without using live PayPal, Supabase or AI services.

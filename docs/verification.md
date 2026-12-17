# Grant calendar verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | 0 days | 15 days | 45 days |
|---|---|---|---|---|
| G-141 | STEM grant: nonprofits, any state, 40 days left | done | done | review |
| G-142 | Rural grant: nonprofits, Iowa only, 60 days left | stop | stop | stop |
| G-143 | Arts grant: nonprofits, Texas, 9 days left | done | review | review |
| G-144 | Health grant: the notice is unclear on matching funds | review | review | review |
| G-145 | School grant: public schools only, 30 days left | stop | stop | stop |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **days remaining** panel fits.
2. Set **Skip if the deadline is closer than** to **45 days**. Confirm **G-141** shows “Worth a rush?”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **15 days**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Flag a funding deadline that is only nine days away. Apply each setting, then compare the highlighted G-143 record with its corresponding card. Reset the batch before performing the next check.

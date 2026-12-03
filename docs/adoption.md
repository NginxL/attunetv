# Measuring installs and companion use

Use the hosted campaign pages when sharing. Replace the final path segment of https://attunetv-samsung.vercel.app/get/direct with tiktok, linkedin, shorts, betabound, peerlist, creator, aftvnews, github or friend. Use qa for checks. A page open or a social preview crawler does not count as a kit click. The kit button records a request then redirects to the current public ZIP. GitHub separately reports asset downloads, including CI and repeat downloads.

Open the project's Neon SQL Editor and run this read-only report. It needs only the aggregate table, never production keys, sessions or conversations.

    SELECT day, source, event, n
    FROM attune_growth
    WHERE day >= to_char(current_date - 30, 'YYYY-MM-DD') AND source <> 'qa'
    ORDER BY day DESC, source, event;

Kit and preview clicks are button presses. First pairing counts the first observed successful phone approval in a room. First answer counts the first observed successful provider response saved to a room after measurement began. Return counts that room once on its first later UTC day with a completed answer. A room can have multiple viewers and a viewer can create several rooms. Answer completion alone cannot establish usefulness. The ten-minute source cookie carries only a campaign label to a new browser preview room. Existing rooms retain their original channel. Native APK/WGT installs, cross-device handoffs and direct release downloads have no automatic person or channel match.

For **who**, open the [public setup reports](https://github.com/thellis954/attunetv/issues?q=is%3Aissue%20%22Setup%20report%22%20in%3Atitle). The reporter chooses to identify themselves by GitHub handle and can report their device, referral channel, install result and whether an answer was useful. These are voluntary self-reports. GitHub does not provide identities for anonymous asset downloads.

The shared friend link contains no room, invite or conversation details. Never share a pairing QR or the phone's pairing link as a referral.

## Private tester roster

On the paired phone, expand **Join the private tester list**. A viewer can volunteer a nickname and consent to sharing a join date, later answer count and last answer date with the maker. These aliases are self-reported and may repeat. Count activity after consent only. A successful provider response is recorded whether or not it was useful. The viewer can remove the entry on their phone. Re-pairing, erasure or room expiration removes the entry. View this in the private Neon SQL Editor:

    SELECT nickname, joined, answers, last_answer
    FROM attune_testers ORDER BY last_answer DESC NULLS LAST, joined DESC;

No public roster endpoint is provided. Anonymous GitHub downloads cannot be retroactively named.

import { initBotId } from "botid/client/core"

// Vercel BotID: an invisible check that bookings from the #book calendar are sent by people, not bots.
// It adds a proof to these requests; /api/booking verifies it with checkBotId() (botid/server).
// Locally (next dev) every request counts as human.
initBotId({
  protect: [{ path: "/api/booking", method: "POST" }],
})

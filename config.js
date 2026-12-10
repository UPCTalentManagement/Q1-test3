/* ================================================================
   Medical Devices Game Day – settings shared by every page.
   Edit this ONE file after you deploy the Apps Script.
   ================================================================ */
window.MD_CONFIG = {
  // Option A – one Apps Script for all trainers (simplest):
  API_URL: 'https://script.google.com/macros/s/AKfycbyetjy7nxJZq-A0B69p9Nn8cptmybwRwIC0OHHpTwFnPNz85ZajXUJa7yEVbkMtZk3H/exec',            // paste the Web app URL here, e.g. 'https://script.google.com/macros/s/AKfy…/exec'

  // Option B – one Apps Script per trainer (best for 5–7 trainers at the same time).
  // The session code prefix chooses the server: T3-001 → BACKENDS.T3
  BACKENDS: {
    // T1: 'https://script.google.com/macros/s/…/exec',
    // T2: 'https://script.google.com/macros/s/…/exec',
  },

  MEDIA: 'media/',        // media/customers/<name>.png  and  media/voice/<file>.mp3
  SOUND: true             // sound effects on by default (everyone can mute with 🔊)
};

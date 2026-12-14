/**
 * TalkTastic Site Configuration
 * -----------------------------
 * Volunteers can edit this file directly before publishing to Cloudflare Pages
 * (or set temporary links from the Volunteer Setup modal in the browser).
 */
window.TALKTASTIC_CONFIG = {
  communityName: "Speaking English Community",
  programName: "TalkTastic",
  tagline: "Where Talks Turn Fantastic",
  subTagline: "Voice Chats, Diverse Topics, Endless Fun!",

  // Weekly session schedule in West Indonesia Time (WIB / UTC+7)
  schedule: {
    dayOfWeek: 6, // 0 = Sun, 6 = Saturday
    startHourWIB: 20,
    startMinuteWIB: 15,
    endHourWIB: 21,
    endMinuteWIB: 15,
    timezone: "Asia/Jakarta"
  },

  // Community & session links
  // Google Meet changes every week and is shared in the WhatsApp group right before 20:15 WIB.
  // Leave googleMeet as "" so visitors are guided smoothly to the WhatsApp group (or set temporarily in Volunteer Setup).
  links: {
    googleMeet: "",
    whatsappGroup: "https://chat.whatsapp.com/BQUOhPG9AlLLbLFy621sri",
    youtubePlaylist: "https://youtube.com/playlist?list=PLjbaRD0N3eB2ut_zp4RLpiQkdc9M9qqW4",
    youtubeChannel: "https://www.youtube.com/@speakingenglishcommunity"
  },

  // Set to a topic id (e.g. "taking-breaks") to pin a specific topic for this week,
  // or keep null to rotate automatically each week based on the ISO week number.
  featuredTopicId: null
};

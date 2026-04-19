/**
 * AI Detection Utility
 * Simulates AI detection based on filename keywords
 */

const ANIMAL_PROFILES = {
  monkey: {
    animal: 'Monkey',
    emoji: '🐒',
    confidence: 94,
    damage: 'Destroys crops, pulls out plants and fruits violently.',
    precautions: ['Activate alarm 🔊', 'Turn on lights 💡', 'Send alert 📱', 'Deploy scarecrow 🤖'],
  },
  cow: {
    animal: 'Cow',
    emoji: '🐄',
    confidence: 89,
    damage: 'Eats and tramples crops, causes field-wide damage.',
    precautions: ['Activate alarm 🔊', 'Turn on perimeter lights 💡', 'Notify farmer 📱'],
  },
  bird: {
    animal: 'Bird',
    emoji: '🐦',
    confidence: 91,
    damage: 'Eats seeds and young plants, attacks in flocks.',
    precautions: ['Activate ultrasonic alarm 🔊', 'Turn on lights 💡', 'Deploy nets 🕸️'],
  },
  dog: {
    animal: 'Dog',
    emoji: '🐕',
    confidence: 87,
    damage: 'Can damage young plants and scare livestock.',
    precautions: ['Activate alarm 🔊', 'Send alert 📱'],
  },
  elephant: {
    animal: 'Elephant',
    emoji: '🐘',
    confidence: 97,
    damage: 'Massive crop destruction and infrastructure damage.',
    precautions: ['URGENT alarm 🚨', 'All lights ON 💡', 'Call authorities 📞', 'Emergency alert 📱'],
  },
  deer: {
    animal: 'Deer',
    emoji: '🦌',
    confidence: 88,
    damage: 'Grazes on crops, especially at night.',
    precautions: ['Activate alarm 🔊', 'Motion lights 💡', 'Notify farmer 📱'],
  },
};

/**
 * Run simulated AI detection on a filename
 * @param {string} filename - image filename
 * @returns {object} Detection result
 */
export function runAIDetection(filename) {
  const name = filename.toLowerCase();

  // Check for human
  if (name.includes('person') || name.includes('human') || name.includes('man') || name.includes('woman') || name.includes('people')) {
    return {
      type: 'Human',
      emoji: '🧑',
      animal: null,
      confidence: 96,
      damage: 'Possible unauthorized intrusion into the field.',
      precautions: ['Send alert to farmer 📱', 'Activate warning lights 💡', 'Record footage 📹', 'Notify local authorities if suspicious 🚨'],
      color: 'warning',
    };
  }

  // Check for animals
  for (const [key, profile] of Object.entries(ANIMAL_PROFILES)) {
    if (name.includes(key)) {
      return {
        type: 'Animal',
        emoji: profile.emoji,
        animal: profile.animal,
        confidence: profile.confidence,
        damage: profile.damage,
        precautions: profile.precautions,
        color: 'danger',
      };
    }
  }

  // Safe / Unknown
  return {
    type: 'Safe',
    emoji: '✅',
    animal: null,
    confidence: 70,
    damage: 'No immediate threat detected.',
    precautions: ['Continue monitoring 👁️', 'Re-scan if suspicious'],
    color: 'success',
  };
}

/**
 * Format timestamp for display
 */
export function formatTimestamp(isoString) {
  const d = new Date(isoString);
  const date = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  const time = d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  return { date, time, full: `${date}, ${time}` };
}

/**
 * Get hour label for time-of-day chart
 */
export function getTimeLabel(isoString) {
  const h = new Date(isoString).getHours();
  return h >= 6 && h < 18 ? 'Day (6AM–6PM)' : 'Night (6PM–6AM)';
}

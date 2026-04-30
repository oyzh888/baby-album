/**
 * Auto-group photos into albums.
 * Priority: age milestones > scene events > daily growth
 */

const MILESTONES = [
  { days: 30, label: '满月纪念' },
  { days: 100, label: '100天纪念' },
  { days: 180, label: '半岁纪念' },
  { days: 365, label: '一岁纪念' },
  { days: 730, label: '两岁纪念' },
];

const SCENE_ALBUMS = {
  birthday: '生日回忆',
  eating: '美食时光',
  sleep: '睡眠日常',
  outing: '出游记录',
  family: '全家福',
  bath: '洗澡时光',
  play: '玩耍时光',
};

const MILESTONE_RANGE = 5; // ±5 days

function groupPhotos(photos) {
  const albums = {};

  for (const photo of photos) {
    let albumName = null;

    // 1. Check age milestones (±5 days)
    for (const ms of MILESTONES) {
      if (Math.abs(photo.babyAgeDays - ms.days) <= MILESTONE_RANGE) {
        albumName = ms.label;
        break;
      }
    }

    // 2. Check scene
    if (!albumName && SCENE_ALBUMS[photo.scene]) {
      albumName = SCENE_ALBUMS[photo.scene];
    }

    // 3. Fallback
    if (!albumName) {
      albumName = '日常成长';
    }

    photo.album = albumName;

    if (!albums[albumName]) {
      albums[albumName] = { name: albumName, photos: [] };
    }
    albums[albumName].photos.push(photo);
  }

  return Object.values(albums);
}

module.exports = { groupPhotos };

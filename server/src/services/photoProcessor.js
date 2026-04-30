const fs = require('fs');
const exifParser = require('exif-parser');
const { v4: uuidv4 } = require('uuid');
const { mockRecognize } = require('./sceneRecognizer');

function readExifDate(filePath) {
  try {
    const buf = fs.readFileSync(filePath);
    const parser = exifParser.create(buf);
    const result = parser.parse();
    if (result.tags.DateTimeOriginal) {
      return new Date(result.tags.DateTimeOriginal * 1000);
    }
  } catch (_) {}
  return null;
}

function ageLabel(days) {
  if (days < 0) return '出生前';
  if (days <= 30) return `${days}天`;
  if (days < 365) {
    const months = Math.floor(days / 30);
    return `${months}个月`;
  }
  const years = Math.floor(days / 365);
  const remainMonths = Math.floor((days % 365) / 30);
  return remainMonths > 0 ? `${years}岁${remainMonths}个月` : `${years}岁`;
}

async function processPhoto(file, birthDate) {
  const exifDate = readExifDate(file.path);
  const takenAt = exifDate || new Date(file.filename.slice(0, 8)) || new Date();

  const diffMs = takenAt.getTime() - birthDate.getTime();
  const babyAgeDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));

  const { scene, tags, caption } = mockRecognize(babyAgeDays);

  return {
    photoId: uuidv4(),
    filename: file.filename,
    url: `/uploads/${file.filename}`,
    takenAt: takenAt.toISOString().slice(0, 10),
    babyAgeDays,
    babyAgeLabel: ageLabel(babyAgeDays),
    scene,
    tags,
    album: null, // filled by grouper
    caption,
  };
}

module.exports = { processPhoto };

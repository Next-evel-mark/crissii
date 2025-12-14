export const christmasMessages = [
  "Wishing you a season filled with warm moments and cherished memories. Merry Christmas!",
  "May your Christmas sparkle with moments of love, laughter and goodwill. Happy Holidays!",
  "Sending you peace, love, and joy this Christmas season and throughout the coming year!",
  "May the magic of Christmas fill your heart with warmth and happiness!",
  "Wishing you all the best this wonderful holiday has to offer. Merry Christmas!",
  "May your world be filled with warmth and good cheer this Christmas season!",
  "Hope your Christmas is wrapped with joy and filled with love. Happy Holidays!",
  "May the spirit of Christmas bring you peace, the gladness of Christmas give you hope, and the warmth of Christmas grant you love!",
  "Wishing you a Merry Christmas and a Happy New Year filled with hope, happiness, and prosperity!",
  "May this festive season bring you closer to all those that you treasure in your heart. Merry Christmas!",
  "Sending you warm wishes for a wonderful Christmas and a Happy New Year!",
  "May the Christmas season fill your home with joy, your heart with love, and your life with laughter!",
  "Here's to a season of love and harmony. May your holidays be merry and bright!",
  "Wishing you the gift of faith, the blessing of hope, and the peace of love at Christmas!",
  "May your Christmas be decorated with cheer and filled with love. Have a wonderful holiday season!"
];

export function getRandomMessage(): string {
  return christmasMessages[Math.floor(Math.random() * christmasMessages.length)];
}

export function generateUniqueCode(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

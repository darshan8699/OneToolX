export const getQrCodeUrl = (data: string): string => {
  if (!data.trim()) return '';
  return `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(data)}`;
};

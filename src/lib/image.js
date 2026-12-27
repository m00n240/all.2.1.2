// 사진 줄이기: 고른 사진을 가로 400px로 줄여서 글자(data URL)로 바꿈
// 이렇게 하면 따로 사진 저장소 없이 추천과 함께 Firestore에 저장할 수 있음 (문서 하나는 1MB까지)
const MAX_WIDTH = 400;
const MAX_HEIGHT = 800;
const MAX_LENGTH = 300000; // firestore.rules의 제한과 같은 값

export const shrinkImage = async (file) => {
  if (!file.type.startsWith("image/")) throw new Error("사진 파일만 올릴 수 있습니다.");

  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode().catch(() => {
      throw new Error("열 수 없는 사진입니다. JPG나 PNG로 올려 주세요.");
    });

    // 작은 종이(canvas)에 줄여서 다시 그림
    const scale = Math.min(1, MAX_WIDTH / image.naturalWidth, MAX_HEIGHT / image.naturalHeight);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.naturalWidth * scale);
    canvas.height = Math.round(image.naturalHeight * scale);
    const context = canvas.getContext("2d");
    context.fillStyle = "#fff"; // 투명한 PNG가 까맣게 되지 않게
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    const result = canvas.toDataURL("image/jpeg", 0.8);
    if (result.length > MAX_LENGTH) throw new Error("사진이 너무 큽니다. 다른 사진을 골라 주세요.");
    return result;
  } finally {
    URL.revokeObjectURL(url);
  }
};

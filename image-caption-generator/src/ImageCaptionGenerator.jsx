import { useState } from "react";

function ImageCaptionGenerator() {
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);

  const generateImageAndCaption = async () => {
    setLoading(true);
    setCaption("");
    setImageUrl("");

    try {
      const randomId = Math.floor(Math.random() * 1000);
      const imgUrl = `https://picsum.photos/id/${randomId}/600/400`;

      await new Promise((resolve) => setTimeout(resolve, 1500));

      const mockCaptions = [
        "A quiet moment under the evening sun",
        "A glimpse of beauty in chaos ✨",
        "Captured perfection — nature’s poetry 🌿",
        "Wanderlust in pixels",
        "Dreams painted in light and color ",
        "Where silence speaks louder than words",
        "A frame frozen in time ",
        "The art of stillness in motion ",
        "When shadows dance with light",
        "A whisper of the wild ",
        "Serenity stitched in pixels ",
        "The sky wrote a poem today ",
        "A moment that didn’t ask to be perfect ",
        "The world paused, and beauty spoke ",
        "A story untold, yet deeply felt ",
        "The calm before the click ",
        "A canvas of fleeting wonder ",
        "Where color meets emotion ",
        "A silent song of the soul ",
        "The poetry of perspective ",
      ];

      const randomCaption =
        mockCaptions[Math.floor(Math.random() * mockCaptions.length)];

      setImageUrl(imgUrl);
      setCaption(randomCaption);
    } catch {
      setCaption("Oops! Something went wrong 😢");
    }

    setLoading(false);
  };

  const downloadImageWithCaption = () => {
    if (!imageUrl || !caption) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageUrl;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height + 60;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      ctx.fillStyle = "white";
      ctx.font = "20px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(caption, canvas.width / 2, canvas.height - 20);

      const link = document.createElement("a");
      link.download = "captioned-image.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-gray-800 text-white flex flex-col items-center justify-center px-6 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-10 text-center tracking-wide">
       AI Image Caption Generator
      </h1>

      {loading ? (
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-8"></div>
      ) : (
        imageUrl && (
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-lg mb-8 max-w-xl w-full transition-opacity duration-700 animate-fade-in">
            <img
              src={imageUrl}
              alt="Generated"
              crossOrigin="anonymous"
              className="rounded-md w-full object-cover mb-4"
            />
            {caption && (
              <p className="text-center text-lg italic text-slate-200">
                {caption}
              </p>
            )}
          </div>
        )
      )}

      <button
        onClick={generateImageAndCaption}
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition duration-300"
      >
        {loading ? "Generating..." : "✨ Generate Image & Caption"}
      </button>

      {imageUrl && caption && !loading && (
        <button
          onClick={downloadImageWithCaption}
          className="mt-4 px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition"
        >
          ⬇️ Download Image + Caption
        </button>
      )}
    </div>
  );
}

export default ImageCaptionGenerator;
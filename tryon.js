// قراءة الاختيارات من الرابط
const params = new URLSearchParams(window.location.search);
const garment = {
  name: params.get('name') || 'منتج',
  color: params.get('color') || '',
  size: params.get('size') || ''
};
document.getElementById('garmentInfo').textContent =
  `${garment.name} | المقاس: ${garment.size} | اللون: ${garment.color}`;

const video = document.getElementById('video');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const captureBtn = document.getElementById('captureBtn');
const preview = document.getElementById('preview');

let stream = null;

// تشغيل الكاميرا
startBtn.addEventListener('click', async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    video.srcObject = stream;
    video.hidden = false;
    captureBtn.hidden = false;
    stopBtn.hidden = false;
    startBtn.hidden = true;
  } catch (err) {
    console.error(err);
    alert('ما قدرناش نفتح الكاميرا. اتأكد إنك وافقت على الإذن.');
  }
});

// إيقاف الكاميرا
stopBtn.addEventListener('click', () => {
  if (stream) stream.getTracks().forEach(t => t.stop());
  video.srcObject = null;
  video.hidden = true;
  captureBtn.hidden = true;
  stopBtn.hidden = true;
  startBtn.hidden = false;
});

// التقاط صورة من الفيديو
// دي الصورة اللي هنبعتها للـ API بعدين
captureBtn.addEventListener('click', () => {
  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext('2d').drawImage(video, 0, 0);
  preview.src = canvas.toDataURL('image/jpeg', 0.9);
  preview.hidden = false;
});
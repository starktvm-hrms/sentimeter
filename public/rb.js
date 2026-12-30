(()=>{
"use strict";
/* ===== Social media and contact icons: Font Awesome Free 6.5.2 (icons CC BY 4.0, https://fontawesome.com/license/free) ===== */
const SOCIAL_ICONS = {"facebook":{"l":"Facebook","c":"#1877F2","w":512,"h":512,"d":"M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5V334.2H141.4V256h52.8V222.3c0-87.1 39.4-127.5 125-127.5c16.2 0 44.2 3.2 55.7 6.4V172c-6-.6-16.5-1-29.6-1c-42 0-58.2 15.9-58.2 57.2V256h83.6l-14.4 78.2H287V510.1C413.8 494.8 512 386.9 512 256h0z"},"instagram":{"l":"Instagram","c":"#E4405F","w":448,"h":512,"d":"M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"},"x-twitter":{"l":"X","c":"#000000","w":512,"h":512,"d":"M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"},"linkedin":{"l":"LinkedIn","c":"#0A66C2","w":448,"h":512,"d":"M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"},"youtube":{"l":"YouTube","c":"#FF0000","w":576,"h":512,"d":"M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"},"tiktok":{"l":"TikTok","c":"#000000","w":448,"h":512,"d":"M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"},"whatsapp":{"l":"WhatsApp","c":"#25D366","w":448,"h":512,"d":"M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"},"threads":{"l":"Threads","c":"#000000","w":448,"h":512,"d":"M331.5 235.7c2.2 .9 4.2 1.9 6.3 2.8c29.2 14.1 50.6 35.2 61.8 61.4c15.7 36.5 17.2 95.8-30.3 143.2c-36.2 36.2-80.3 52.5-142.6 53h-.3c-70.2-.5-124.1-24.1-160.4-70.2c-32.3-41-48.9-98.1-49.5-169.6V256v-.2C17 184.3 33.6 127.2 65.9 86.2C102.2 40.1 156.2 16.5 226.4 16h.3c70.3 .5 124.9 24 162.3 69.9c18.4 22.7 32 50 40.6 81.7l-40.4 10.8c-7.1-25.8-17.8-47.8-32.2-65.4c-29.2-35.8-73-54.2-130.5-54.6c-57 .5-100.1 18.8-128.2 54.4C72.1 146.1 58.5 194.3 58 256c.5 61.7 14.1 109.9 40.3 143.3c28 35.6 71.2 53.9 128.2 54.4c51.4-.4 85.4-12.6 113.7-40.9c32.3-32.2 31.7-71.8 21.4-95.9c-6.1-14.2-17.1-26-31.9-34.9c-3.7 26.9-11.8 48.3-24.7 64.8c-17.1 21.8-41.4 33.6-72.7 35.3c-23.6 1.3-46.3-4.4-63.9-16c-20.8-13.8-33-34.8-34.3-59.3c-2.5-48.3 35.7-83 95.2-86.4c21.1-1.2 40.9-.3 59.2 2.8c-2.4-14.8-7.3-26.6-14.6-35.2c-10-11.7-25.6-17.7-46.2-17.8H227c-16.6 0-39 4.6-53.3 26.3l-34.4-23.6c19.2-29.1 50.3-45.1 87.8-45.1h.8c62.6 .4 99.9 39.5 103.7 107.7l-.2 .2zm-156 68.8c1.3 25.1 28.4 36.8 54.6 35.3c25.6-1.4 54.6-11.4 59.5-73.2c-13.2-2.9-27.8-4.4-43.4-4.4c-4.8 0-9.6 .1-14.4 .4c-42.9 2.4-57.2 23.2-56.2 41.8l-.1 .1z"},"pinterest":{"l":"Pinterest","c":"#BD081C","w":496,"h":512,"d":"M496 256c0 137-111 248-248 248-25.6 0-50.2-3.9-73.4-11.1 10.1-16.5 25.2-43.5 30.8-65 3-11.6 15.4-59 15.4-59 8.1 15.4 31.7 28.5 56.8 28.5 74.8 0 128.7-68.8 128.7-154.3 0-81.9-66.9-143.2-152.9-143.2-107 0-163.9 71.8-163.9 150.1 0 36.4 19.4 81.7 50.3 96.1 4.7 2.2 7.2 1.2 8.3-3.3.8-3.4 5-20.3 6.9-28.1.6-2.5.3-4.7-1.7-7.1-10.1-12.5-18.3-35.3-18.3-56.6 0-54.7 41.4-107.6 112-107.6 60.9 0 103.6 41.5 103.6 100.9 0 67.1-33.9 113.6-78 113.6-24.3 0-42.6-20.1-36.7-44.8 7-29.5 20.5-61.3 20.5-82.6 0-19-10.2-34.9-31.4-34.9-24.9 0-44.9 25.7-44.9 60.2 0 22 7.4 36.8 7.4 36.8s-24.5 103.8-29 123.2c-5 21.4-3 51.6-.9 71.2C65.4 450.9 0 361.1 0 256 0 119 111 8 248 8s248 111 248 248z"},"snapchat":{"l":"Snapchat","c":"#FFFC00","w":512,"h":512,"d":"M496.926,366.6c-3.373-9.176-9.8-14.086-17.112-18.153-1.376-.806-2.641-1.451-3.72-1.947-2.182-1.128-4.414-2.22-6.634-3.373-22.8-12.09-40.609-27.341-52.959-45.42a102.889,102.889,0,0,1-9.089-16.12c-1.054-3.013-1-4.724-.248-6.287a10.221,10.221,0,0,1,2.914-3.038c3.918-2.591,7.96-5.22,10.7-6.993,4.885-3.162,8.754-5.667,11.246-7.44,9.362-6.547,15.909-13.5,20-21.278a42.371,42.371,0,0,0,2.1-35.191c-6.2-16.318-21.613-26.449-40.287-26.449a55.543,55.543,0,0,0-11.718,1.24c-1.029.224-2.059.459-3.063.72.174-11.16-.074-22.94-1.066-34.534-3.522-40.758-17.794-62.123-32.674-79.16A130.167,130.167,0,0,0,332.1,36.443C309.515,23.547,283.91,17,256,17S202.6,23.547,180,36.443a129.735,129.735,0,0,0-33.281,26.783c-14.88,17.038-29.152,38.44-32.673,79.161-.992,11.594-1.24,23.435-1.079,34.533-1-.26-2.021-.5-3.051-.719a55.461,55.461,0,0,0-11.717-1.24c-18.687,0-34.125,10.131-40.3,26.449a42.423,42.423,0,0,0,2.046,35.228c4.105,7.774,10.652,14.731,20.014,21.278,2.48,1.736,6.361,4.24,11.246,7.44,2.641,1.711,6.5,4.216,10.28,6.72a11.054,11.054,0,0,1,3.3,3.311c.794,1.624.818,3.373-.36,6.6a102.02,102.02,0,0,1-8.94,15.785c-12.077,17.669-29.363,32.648-51.434,44.639C32.355,348.608,20.2,352.75,15.069,366.7c-3.868,10.528-1.339,22.506,8.494,32.6a49.137,49.137,0,0,0,12.4,9.387,134.337,134.337,0,0,0,30.342,12.139,20.024,20.024,0,0,1,6.126,2.741c3.583,3.137,3.075,7.861,7.849,14.78a34.468,34.468,0,0,0,8.977,9.127c10.019,6.919,21.278,7.353,33.207,7.811,10.776.41,22.989.881,36.939,5.481,5.778,1.91,11.78,5.605,18.736,9.92C194.842,480.951,217.707,495,255.973,495s61.292-14.123,78.118-24.428c6.907-4.24,12.872-7.9,18.489-9.758,13.949-4.613,26.163-5.072,36.939-5.481,11.928-.459,23.187-.893,33.206-7.812a34.584,34.584,0,0,0,10.218-11.16c3.434-5.84,3.348-9.919,6.572-12.771a18.971,18.971,0,0,1,5.753-2.629A134.893,134.893,0,0,0,476.02,408.71a48.344,48.344,0,0,0,13.019-10.193l.124-.149C498.389,388.5,500.708,376.867,496.926,366.6Zm-34.013,18.277c-20.745,11.458-34.533,10.23-45.259,17.137-9.114,5.865-3.72,18.513-10.342,23.076-8.134,5.617-32.177-.4-63.239,9.858-25.618,8.469-41.961,32.822-88.038,32.822s-62.036-24.3-88.076-32.884c-31-10.255-55.092-4.241-63.239-9.858-6.609-4.563-1.24-17.211-10.341-23.076-10.739-6.907-24.527-5.679-45.26-17.075-13.206-7.291-5.716-11.8-1.314-13.937,75.143-36.381,87.133-92.552,87.666-96.719.645-5.046,1.364-9.014-4.191-14.148-5.369-4.96-29.189-19.7-35.8-24.316-10.937-7.638-15.748-15.264-12.2-24.638,2.48-6.485,8.531-8.928,14.879-8.928a27.643,27.643,0,0,1,5.965.67c12,2.6,23.659,8.617,30.392,10.242a10.749,10.749,0,0,0,2.48.335c3.6,0,4.86-1.811,4.612-5.927-.768-13.132-2.628-38.725-.558-62.644,2.84-32.909,13.442-49.215,26.04-63.636,6.051-6.932,34.484-36.976,88.857-36.976s82.88,29.92,88.931,36.827c12.611,14.421,23.225,30.727,26.04,63.636,2.071,23.919.285,49.525-.558,62.644-.285,4.327,1.017,5.927,4.613,5.927a10.648,10.648,0,0,0,2.48-.335c6.745-1.624,18.4-7.638,30.4-10.242a27.641,27.641,0,0,1,5.964-.67c6.386,0,12.4,2.48,14.88,8.928,3.546,9.374-1.24,17-12.189,24.639-6.609,4.612-30.429,19.343-35.8,24.315-5.568,5.134-4.836,9.1-4.191,14.149.533,4.228,12.511,60.4,87.666,96.718C468.629,373.011,476.119,377.524,462.913,384.877Z"},"telegram":{"l":"Telegram","c":"#26A5E4","w":496,"h":512,"d":"M248,8C111.033,8,0,119.033,0,256S111.033,504,248,504,496,392.967,496,256,384.967,8,248,8ZM362.952,176.66c-3.732,39.215-19.881,134.378-28.1,178.3-3.476,18.584-10.322,24.816-16.948,25.425-14.4,1.326-25.338-9.517-39.287-18.661-21.827-14.308-34.158-23.215-55.346-37.177-24.485-16.135-8.612-25,5.342-39.5,3.652-3.793,67.107-61.51,68.335-66.746.153-.655.3-3.1-1.154-4.384s-3.59-.849-5.135-.5q-3.283.746-104.608,69.142-14.845,10.194-26.894,9.934c-8.855-.191-25.888-5.006-38.551-9.123-15.531-5.048-27.875-7.717-26.8-16.291q.84-6.7,18.45-13.7,108.446-47.248,144.628-62.3c68.872-28.647,83.183-33.623,92.511-33.789,2.052-.034,6.639.474,9.61,2.885a10.452,10.452,0,0,1,3.53,6.716A43.765,43.765,0,0,1,362.952,176.66Z"},"reddit":{"l":"Reddit","c":"#FF4500","w":512,"h":512,"d":"M0 256C0 114.6 114.6 0 256 0S512 114.6 512 256s-114.6 256-256 256L37.1 512c-13.7 0-20.5-16.5-10.9-26.2L75 437C28.7 390.7 0 326.7 0 256zM349.6 153.6c23.6 0 42.7-19.1 42.7-42.7s-19.1-42.7-42.7-42.7c-20.6 0-37.8 14.6-41.8 34c-34.5 3.7-61.4 33-61.4 68.4l0 .2c-37.5 1.6-71.8 12.3-99 29.1c-10.1-7.8-22.8-12.5-36.5-12.5c-33 0-59.8 26.8-59.8 59.8c0 24 14.1 44.6 34.4 54.1c2 69.4 77.6 125.2 170.6 125.2s168.7-55.9 170.6-125.3c20.2-9.6 34.1-30.2 34.1-54c0-33-26.8-59.8-59.8-59.8c-13.7 0-26.3 4.6-36.4 12.4c-27.4-17-62.1-27.7-100-29.1l0-.2c0-25.4 18.9-46.5 43.4-49.9l0 0c4.4 18.8 21.3 32.8 41.5 32.8zM177.1 246.9c16.7 0 29.5 17.6 28.5 39.3s-13.5 29.6-30.3 29.6s-31.4-8.8-30.4-30.5s15.4-38.3 32.1-38.3zm190.1 38.3c1 21.7-13.7 30.5-30.4 30.5s-29.3-7.9-30.3-29.6c-1-21.7 11.8-39.3 28.5-39.3s31.2 16.6 32.1 38.3zm-48.1 56.7c-10.3 24.6-34.6 41.9-63 41.9s-52.7-17.3-63-41.9c-1.2-2.9 .8-6.2 3.9-6.5c18.4-1.9 38.3-2.9 59.1-2.9s40.7 1 59.1 2.9c3.1 .3 5.1 3.6 3.9 6.5z"},"google":{"l":"Google","c":"#4285F4","w":488,"h":512,"d":"M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"},"spotify":{"l":"Spotify","c":"#1DB954","w":496,"h":512,"d":"M248 8C111.1 8 0 119.1 0 256s111.1 248 248 248 248-111.1 248-248S384.9 8 248 8zm100.7 364.9c-4.2 0-6.8-1.3-10.7-3.6-62.4-37.6-135-39.2-206.7-24.5-3.9 1-9 2.6-11.9 2.6-9.7 0-15.8-7.7-15.8-15.8 0-10.3 6.1-15.2 13.6-16.8 81.9-18.1 165.6-16.5 237 26.2 6.1 3.9 9.7 7.4 9.7 16.5s-7.1 15.4-15.2 15.4zm26.9-65.6c-5.2 0-8.7-2.3-12.3-4.2-62.5-37-155.7-51.9-238.6-29.4-4.8 1.3-7.4 2.6-11.9 2.6-10.7 0-19.4-8.7-19.4-19.4s5.2-17.8 15.5-20.7c27.8-7.8 56.2-13.6 97.8-13.6 64.9 0 127.6 16.1 177 45.5 8.1 4.8 11.3 11 11.3 19.7-.1 10.8-8.5 19.5-19.4 19.5zm31-76.2c-5.2 0-8.4-1.3-12.9-3.9-71.2-42.5-198.5-52.7-280.9-29.7-3.6 1-8.1 2.6-12.9 2.6-13.2 0-23.3-10.3-23.3-23.6 0-13.6 8.4-21.3 17.4-23.9 35.2-10.3 74.6-15.2 117.5-15.2 73 0 149.5 15.2 205.4 47.8 7.8 4.5 12.9 10.7 12.9 22.6 0 13.6-11 23.3-23.2 23.3z"},"discord":{"l":"Discord","c":"#5865F2","w":640,"h":512,"d":"M524.531,69.836a1.5,1.5,0,0,0-.764-.7A485.065,485.065,0,0,0,404.081,32.03a1.816,1.816,0,0,0-1.923.91,337.461,337.461,0,0,0-14.9,30.6,447.848,447.848,0,0,0-134.426,0,309.541,309.541,0,0,0-15.135-30.6,1.89,1.89,0,0,0-1.924-.91A483.689,483.689,0,0,0,116.085,69.137a1.712,1.712,0,0,0-.788.676C39.068,183.651,18.186,294.69,28.43,404.354a2.016,2.016,0,0,0,.765,1.375A487.666,487.666,0,0,0,176.02,479.918a1.9,1.9,0,0,0,2.063-.676A348.2,348.2,0,0,0,208.12,430.4a1.86,1.86,0,0,0-1.019-2.588,321.173,321.173,0,0,1-45.868-21.853,1.885,1.885,0,0,1-.185-3.126c3.082-2.309,6.166-4.711,9.109-7.137a1.819,1.819,0,0,1,1.9-.256c96.229,43.917,200.41,43.917,295.5,0a1.812,1.812,0,0,1,1.924.233c2.944,2.426,6.027,4.851,9.132,7.16a1.884,1.884,0,0,1-.162,3.126,301.407,301.407,0,0,1-45.89,21.83,1.875,1.875,0,0,0-1,2.611,391.055,391.055,0,0,0,30.014,48.815,1.864,1.864,0,0,0,2.063.7A486.048,486.048,0,0,0,610.7,405.729a1.882,1.882,0,0,0,.765-1.352C623.729,277.594,590.933,167.465,524.531,69.836ZM222.491,337.58c-28.972,0-52.844-26.587-52.844-59.239S193.056,219.1,222.491,219.1c29.665,0,53.306,26.82,52.843,59.239C275.334,310.993,251.924,337.58,222.491,337.58Zm195.38,0c-28.971,0-52.843-26.587-52.843-59.239S388.437,219.1,417.871,219.1c29.667,0,53.307,26.82,52.844,59.239C470.715,310.993,447.538,337.58,417.871,337.58Z"},"globe":{"l":"Website","c":"#6739F5","w":512,"h":512,"d":"M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z"},"envelope":{"l":"Email","c":"#6739F5","w":512,"h":512,"d":"M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"},"phone":{"l":"Phone","c":"#6739F5","w":512,"h":512,"d":"M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"},"location-dot":{"l":"Location","c":"#6739F5","w":384,"h":512,"d":"M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"},"hashtag":{"l":"Hashtag","c":"#6739F5","w":448,"h":512,"d":"M181.3 32.4c17.4 2.9 29.2 19.4 26.3 36.8L197.8 128h95.1l11.5-69.3c2.9-17.4 19.4-29.2 36.8-26.3s29.2 19.4 26.3 36.8L357.8 128H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H347.1L325.8 320H384c17.7 0 32 14.3 32 32s-14.3 32-32 32H315.1l-11.5 69.3c-2.9 17.4-19.4 29.2-36.8 26.3s-29.2-19.4-26.3-36.8l9.8-58.7H155.1l-11.5 69.3c-2.9 17.4-19.4 29.2-36.8 26.3s-29.2-19.4-26.3-36.8L90.2 384H32c-17.7 0-32-14.3-32-32s14.3-32 32-32h68.9l21.3-128H64c-17.7 0-32-14.3-32-32s14.3-32 32-32h68.9l11.5-69.3c2.9-17.4 19.4-29.2 36.8-26.3zM187.1 192L165.8 320h95.1l21.3-128H187.1z"},"at":{"l":"Mention","c":"#6739F5","w":512,"h":512,"d":"M256 64C150 64 64 150 64 256s86 192 192 192c17.7 0 32 14.3 32 32s-14.3 32-32 32C114.6 512 0 397.4 0 256S114.6 0 256 0S512 114.6 512 256v32c0 53-43 96-96 96c-29.3 0-55.6-13.2-73.2-33.9C320 371.1 289.5 384 256 384c-70.7 0-128-57.3-128-128s57.3-128 128-128c27.9 0 53.7 8.9 74.7 24.1c5.7-5 13.1-8.1 21.3-8.1c17.7 0 32 14.3 32 32v80 32c0 17.7 14.3 32 32 32s32-14.3 32-32V256c0-106-86-192-192-192zm64 192a64 64 0 1 0 -128 0 64 64 0 1 0 128 0z"}};

/* ===== Custom Report Builder: core document model ===== */
const MM = 96 / 25.4;                                   // px per mm at 96 dpi
const PAGE_SIZES = { A4: [210, 297], A3: [297, 420], Letter: [215.9, 279.4] };
const FONTS = ["Inter", "Jost", "Poppins", "Montserrat", "Roboto", "Lato", "Open Sans", "Playfair Display", "Merriweather", "Arial", "Georgia", "Times New Roman", "Verdana", "Courier New"];
const GFONTS = ["Poppins", "Montserrat", "Roboto", "Lato", "Open Sans", "Playfair Display", "Merriweather"];
const PALETTE = ["#6739F5", "#3B82F6", "#14B8A6", "#F59E0B", "#EC4899", "#22C55E", "#EF4444", "#8B5CF6", "#0EA5E9", "#64748B"];
const PLAT_COLORS = { facebook: "#1877F2", instagram: "#D62976", youtube: "#E60000", linkedin: "#0A66C2", x: "#111111", tiktok: "#25F4EE" };
const FIELDS = [["client_name", "Client Name"], ["brand_name", "Brand Name"], ["report_title", "Report Title"], ["reporting_period", "Reporting Period"],
  ["generated_date", "Report Generated Date"], ["agency_name", "Agency Name"], ["page_number", "Page Number"], ["total_pages", "Total Pages"]];

const uid = (p = "e") => p + Math.random().toString(36).slice(2, 10);
const clone = o => JSON.parse(JSON.stringify(o));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rnd = v => Math.round(v * 10) / 10;

function loadGoogleFont(f) {
  if (!GFONTS.includes(f) || document.querySelector(`link[data-rbfont="${f}"]`)) return;
  const l = document.createElement("link");
  l.rel = "stylesheet"; l.dataset.rbfont = f;
  l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f)}:wght@400;600;700&display=swap`;
  document.head.appendChild(l);
}
function fontsInDoc(doc) {
  const s = new Set([doc.theme.font]);
  doc.pages.forEach(p => p.elements.forEach(e => { if (e.props && e.props.font) s.add(e.props.font); }));
  s.forEach(loadGoogleFont);
}

function pageDims(doc, pg) {
  const sz = doc.page.size === "Custom" ? [+doc.page.w || 210, +doc.page.h || 297] : (PAGE_SIZES[doc.page.size] || PAGE_SIZES.A4);
  const o = (pg && pg.orientation) || doc.page.orientation;
  const w = Math.round(sz[0] * MM), h = Math.round(sz[1] * MM);
  return o === "landscape" ? [h, w] : [w, h];
}
function pageMM(doc, pg) { const [w, h] = pageDims(doc, pg); return [w / MM, h / MM]; }

/* ----- new documents ----- */
function newDoc(opts = {}) {
  const b = opts.brand ? SMA.brands.find(x => x.id === opts.brand) : null;
  return {
    v: 1, kind: opts.kind || "report", name: opts.name || "Untitled report", brand: opts.brand || "", client: opts.client || (b ? b.name : ""),
    agency: "Stark Agency", website: "starkpeople.in", copyright: `© ${new Date().getFullYear()} Stark Agency. All rights reserved.`,
    period: { preset: "last_month" }, compare: "prev",
    page: { size: "A4", orientation: opts.orientation || "landscape", w: 210, h: 297 },
    theme: { font: "Inter", accent: "#6739F5", ink: "#17132B" },
    header: { enabled: true, height: 64, bg: "#6739F5", color: "#FFFFFF", clientLogo: true, agencyLogo: true, title: true, brand: true, text: "", firstPage: "hide" },
    footer: { enabled: true, height: 36, bg: "#F4F2FB", color: "#5B5675", pageNumber: true, total: true, copyright: false, agency: true, website: true, text: "", firstPage: "hide" },
    pages: [newPage("Page 1")], template_for: ""
  };
}
function newPage(name) {
  return { id: uid("p"), name: name || "Page", bg: "#FFFFFF", bgImage: "", orientation: "", header: "inherit", footer: "inherit", headerText: "", elements: [] };
}

/* ----- element factories ----- */
const TEXT_PRESETS = {
  heading: { html: "Heading", size: 32, weight: 700 },
  subheading: { html: "Subheading", size: 20, weight: 600 },
  text: { html: "Write your text here. Double-click to edit; use {{brand_name}} and other fields for values that fill in automatically.", size: 13, weight: 400 }
};
function baseEl(type, x, y, w, h, props, style) {
  return { id: uid(), type, x, y, w, h, locked: false, hidden: false, group: "", name: "", opacity: 1, link: "",
    style: Object.assign({ bg: "", borderW: 0, borderC: "#E4E1F0", borderS: "solid", radius: 0, shadow: false, pad: 0 }, style || {}), props: props || {} };
}
function makeEl(kind, doc, at) {
  const [pw] = pageDims(doc, curPage());
  const ac = doc.theme.accent;
  const P = (x, y) => at ? [at[0], at[1]] : [x, y];
  let e;
  if (TEXT_PRESETS[kind]) {
    const t = TEXT_PRESETS[kind];
    const [x, y] = P(56, 120);
    e = baseEl("text", x, y, kind === "text" ? 420 : 520, kind === "heading" ? 56 : kind === "subheading" ? 36 : 90,
      { html: t.html, font: "", size: t.size, weight: t.weight, color: kind === "text" ? "#3D3856" : doc.theme.ink, align: "left", lh: 1.35, ls: 0, valign: "top" });
    e.name = kind[0].toUpperCase() + kind.slice(1);
    return e;
  }
  const [x, y] = P(56, 140);
  if (kind.startsWith("shape:")) {   // drawn shapes (SVG): fill, outline and shape type are editable
    e = baseEl("shape", x, y, 140, 140, { shape: kind.slice(6), fill: ac, stroke: "", strokeW: 0 });
    e.name = (SHAPES.find(s => s[0] === kind.slice(6)) || ["", "Shape"])[1];
    if (["arrow_r", "arrow_l", "chevron", "parallelogram", "banner"].includes(kind.slice(6))) e.w = 200;
    if (["arrow_u", "arrow_d"].includes(kind.slice(6))) e.h = 200;
    if (kind.slice(6) === "halfcircle") { e.w = 200; e.h = 100; }
    return e;
  }
  if (kind.startsWith("icon:")) {   // social media / contact icon, optionally with a handle or label beside it
    const k = kind.slice(5), I = SOCIAL_ICONS[k] || SOCIAL_ICONS.facebook;
    e = baseEl("icon", x, y, 56, 56, { icon: k, mode: "brand", bgShape: "none", bgColor: "", fg: "#FFFFFF", color: "", label: "", labelColor: "#17132B", labelSize: 0 });
    e.name = I.l + " icon";
    return e;
  }
  switch (kind) {
    case "image": e = baseEl("image", x, y, 320, 200, { src: "", fit: "cover", px: 50, py: 50, zoom: 1, ratio: "free", align: "center" }, { radius: 8 }); break;
    case "video": e = baseEl("video", x, y, 420, 236, { url: "", src: "", thumb: "", title: "Video title", desc: "", play: true, showText: true }, { radius: 10 }); break;
    case "divider": e = baseEl("divider", x, y, pw - 112, 12, { color: "#E4E1F0", thick: 2, dash: "solid", dir: "h" }); break;
    case "spacer": e = baseEl("spacer", x, y, 200, 40, {}); break;
    case "container": e = baseEl("container", x, y, 340, 200, {}, { bg: "#F6F4FE", radius: 12, borderW: 1, borderC: "#E7E2FB" }); break;
    case "shape": e = baseEl("container", x, y, 120, 120, {}, { bg: ac, radius: 60 }); break;
    case "field": e = baseEl("text", x, y, 260, 28, { html: "{{reporting_period}}", font: "", size: 13, weight: 600, color: "#3D3856", align: "left", lh: 1.3, ls: 0, valign: "top" }); e.name = "Field"; break;
    default:
      if (WIDGETS[kind]) {
        const W = WIDGETS[kind];
        e = baseEl("widget", x, y, W.w || 340, W.h || 220, { kind, cfg: Object.assign({ title: W.label, showTitle: true, platform: "all", brand: "" }, clone(W.cfg || {})) },
          { bg: "#FFFFFF", radius: 12, borderW: 1, borderC: "#ECE9F5", pad: 14, shadow: true });
        e.name = W.label;
      }
  }
  return e;
}

/* ----- editor state ----- */
let ST = null;   // { doc, rid, page, sel, zoom, ... }
const curPage = () => ST && ST.doc.pages[ST.page];
const findEl = id => { for (const p of ST.doc.pages) { const e = p.elements.find(x => x.id === id); if (e) return e; } return null; };
const selEls = () => { const pg = curPage(); return pg ? pg.elements.filter(e => ST.sel.includes(e.id)) : []; };

/* ----- undo / redo (whole-document snapshots) ----- */
function snapshot() { return JSON.stringify({ d: ST.doc, p: ST.page }); }
function commit(label) {
  const s = snapshot();
  if (ST.hist.length && ST.hist[ST.hist.length - 1] === s) return;
  ST.hist.push(s); if (ST.hist.length > 120) ST.hist.shift();
  ST.fut = []; ST.dirty = true; scheduleAutosave();
}
function undo() {
  if (ST.hist.length < 2) return;
  ST.fut.push(ST.hist.pop());
  restore(ST.hist[ST.hist.length - 1]);
}
function redo() {
  if (!ST.fut.length) return;
  const s = ST.fut.pop(); ST.hist.push(s); restore(s);
}
function restore(s) {
  const o = JSON.parse(s); ST.doc = o.d; ST.page = clamp(o.p, 0, ST.doc.pages.length - 1);
  ST.sel = ST.sel.filter(id => curPage().elements.some(e => e.id === id)); ST.editing = null; ST.dirty = true;
  scheduleAutosave(); renderAll();
}

/* ----- HTML sanitising for rich text (only simple formatting and safe links survive) ----- */
const OK_TAGS = new Set(["B", "STRONG", "I", "EM", "U", "BR", "P", "DIV", "SPAN", "UL", "OL", "LI", "A", "FONT", "SUB", "SUP", "S", "STRIKE"]);
const OK_CSS = /^(color|background-color|font-weight|font-style|text-decoration(-line)?|font-size|font-family|text-align)$/;
/* Pasted content: keep the structure (paragraphs, line breaks, bold, italic, underline, lists, links) but drop the source's
   fonts, sizes, colours and classes, so the text box's own formatting applies and can still be changed afterwards. */
function pasteHTML(html, text) {
  if (!html) return esc(text || "").replace(/\r?\n/g, "<br>");
  const d = new DOMParser().parseFromString(html, "text/html");
  const out = document.createElement("div");
  const KEEP = { B: "b", STRONG: "b", I: "i", EM: "i", U: "u", P: "p", DIV: "div", BR: "br", UL: "ul", OL: "ol", LI: "li", A: "a", SUB: "sub", SUP: "sup", S: "s", STRIKE: "s" };
  const BLOCK = /^(H[1-6]|TR|BLOCKQUOTE|PRE|SECTION|ARTICLE|HEADER|FOOTER|TABLE|TBODY|THEAD)$/;
  const conv = (n, into) => {
    [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { into.appendChild(document.createTextNode(c.nodeValue.replace(/\s+/g, " "))); return; }
      if (c.nodeType !== 1 || /^(SCRIPT|STYLE|META|LINK|TITLE|IFRAME|OBJECT|IMG|SVG|VIDEO|HEAD)$/.test(c.tagName)) return;
      const st = (c.getAttribute("style") || "").toLowerCase();
      const gdocsWrap = c.tagName === "B" && /^docs-internal-guid/.test(c.id || "");   // Google Docs wraps everything in a non-bold <b>
      let tag = gdocsWrap || (c.tagName === "B" && /font-weight:\s*(normal|400)/.test(st)) ? null : KEEP[c.tagName] || (BLOCK.test(c.tagName) ? "p" : null);
      if (!tag && c.tagName === "SPAN") tag = /font-weight:\s*(bold|[6-9]00)/.test(st) ? "b" : /font-style:\s*italic/.test(st) ? "i" : /text-decoration[^;]*underline/.test(st) ? "u" : null;
      if (c.tagName === "TD" || c.tagName === "TH") { conv(c, into); into.appendChild(document.createTextNode(" ")); return; }
      if (!tag) { conv(c, into); return; }
      const el = document.createElement(tag);
      if (tag === "a") { const h = c.getAttribute("href") || ""; if (/^(https?:|mailto:)/i.test(h)) { el.setAttribute("href", h); el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener noreferrer"); } }
      if (/^H[1-6]$/.test(c.tagName)) { const b = document.createElement("b"); conv(c, b); el.appendChild(b); } else conv(c, el);
      into.appendChild(el);
    });
  };
  conv(d.body, out);
  return cleanHTML(out.innerHTML.replace(/(<p>\s*<\/p>)+/g, "<br>").trim());
}
/* "Clear formatting": remove fonts, sizes, colours and highlights set inside a text box (structure and bold/italic stay) */
function stripTextStyles(html) {
  const d = new DOMParser().parseFromString(`<div>${html || ""}</div>`, "text/html");
  d.body.querySelectorAll("[style]").forEach(n => {
    const st = n.getAttribute("style").toLowerCase(), keep = [];
    if (/text-align:\s*(center|right|justify)/.test(st)) keep.push(st.match(/text-align:\s*(center|right|justify)/)[0]);
    if (/font-weight:\s*(bold|[6-9]00)/.test(st)) keep.push("font-weight:700");
    if (/font-style:\s*italic/.test(st)) keep.push("font-style:italic");
    if (keep.length) n.setAttribute("style", keep.join(";")); else n.removeAttribute("style");
  });
  d.body.querySelectorAll("font").forEach(f => f.replaceWith(...f.childNodes));
  d.body.querySelectorAll("[class]").forEach(n => n.removeAttribute("class"));
  return cleanHTML(d.body.firstChild.innerHTML);
}
function cleanHTML(html) {
  const d = new DOMParser().parseFromString(`<div>${html || ""}</div>`, "text/html");
  const walk = n => {
    [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) return;
      if (c.nodeType !== 1 || !OK_TAGS.has(c.tagName)) {
        if (c.nodeType === 1 && !["SCRIPT", "STYLE", "IFRAME", "OBJECT"].includes(c.tagName)) { walk(c); c.replaceWith(...c.childNodes); } else c.remove();
        return;
      }
      [...c.attributes].forEach(a => {
        const n2 = a.name.toLowerCase();
        if (n2 === "style") {
          const keep = String(a.value).split(";").map(x => x.trim()).filter(x => { const [k, v] = x.split(":"); return k && v && OK_CSS.test(k.trim().toLowerCase()) && !/url\(|expression|javascript/i.test(v); });
          keep.length ? c.setAttribute("style", keep.join(";")) : c.removeAttribute("style");
        } else if (c.tagName === "A" && n2 === "href") {
          if (!/^(https?:|mailto:)/i.test(a.value.trim())) c.removeAttribute("href");
        } else if (c.tagName === "FONT" && (n2 === "color" || n2 === "face" || n2 === "size")) {
          if (!/^[#\w\s,-]{1,40}$/.test(a.value)) c.removeAttribute(a.name);
        } else c.removeAttribute(a.name);
      });
      if (c.tagName === "A") { c.setAttribute("target", "_blank"); c.setAttribute("rel", "noopener noreferrer"); }
      walk(c);
    });
  };
  walk(d.body.firstChild);
  return d.body.firstChild.innerHTML;
}

/* ----- dynamic fields ----- */
function fieldValues(doc, pageIndex, total) {
  const b = SMA.brands && SMA.brands.find(x => x.id === doc.brand);
  const P = rbPeriod(doc);
  return {
    client_name: doc.client || (b ? b.name : ""), brand_name: b ? b.name : "", report_title: doc.name, reporting_period: P.label,
    generated_date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }), agency_name: doc.agency || "",
    page_number: String(pageIndex + 1), total_pages: String(total)
  };
}
function fillFields(html, vals) {
  return String(html || "").replace(/\{\{\s*([a-z_]+)\s*\}\}/g, (m, k) => k in vals ? esc(vals[k]) : m);
}

/* ===== Data binding: periods, metrics and lists from Sentimeter's analytics ===== */
const PRESETS = [["today", "Today"], ["yesterday", "Yesterday"], ["last_7", "Last 7 days"], ["last_14", "Last 14 days"], ["last_30", "Last 30 days"], ["this_month", "This month"], ["last_month", "Last month"],
  ["last_90", "Last 90 days"], ["last_365", "Last 365 days"], ["this_quarter", "This quarter"], ["last_quarter", "Last quarter"], ["this_year", "This year"], ["custom", "Custom range"]];
const iso = d => localDay(d);
const addDays = (k, n) => { const d = new Date(k + "T00:00:00"); d.setDate(d.getDate() + n); return iso(d); };
const daysBetween = (a, b) => { const out = []; for (let k = a; k <= b; k = addDays(k, 1)) { out.push(k); if (out.length > 800) break; } return out; };
const fmtD = (k, y) => new Date(k + "T00:00:00").toLocaleDateString("en-IN", y ? { day: "numeric", month: "short", year: "numeric" } : { day: "numeric", month: "short" });

function presetRange(preset, from, to) {
  const t = new Date(); t.setHours(0, 0, 0, 0); const today = iso(t);
  const q = Math.floor(t.getMonth() / 3);
  switch (preset) {
    case "today": return [today, today];
    case "yesterday": return [addDays(today, -1), addDays(today, -1)];
    case "last_90": return [addDays(today, -89), today];
    case "last_365": return [addDays(today, -364), today];
    case "last_7": return [addDays(today, -6), today];
    case "last_14": return [addDays(today, -13), today];
    case "last_30": return [addDays(today, -29), today];
    case "this_month": return [iso(new Date(t.getFullYear(), t.getMonth(), 1)), today];
    case "this_quarter": return [iso(new Date(t.getFullYear(), q * 3, 1)), today];
    case "last_quarter": { const s = new Date(t.getFullYear(), q * 3 - 3, 1); return [iso(s), iso(new Date(s.getFullYear(), s.getMonth() + 3, 0))]; }
    case "this_year": return [iso(new Date(t.getFullYear(), 0, 1)), today];
    case "custom": if (from && to && from <= to) return [from, to];
    // fall through
    default: { const s = new Date(t.getFullYear(), t.getMonth() - 1, 1); return [iso(s), iso(new Date(t.getFullYear(), t.getMonth(), 0))]; }
  }
}
function rangeLabel(a, b) {
  const s = new Date(a + "T00:00:00"), e = new Date(b + "T00:00:00");
  if (a === b) return fmtD(a, true);
  const whole = s.getDate() === 1 && addDays(b, 1).slice(8) === "01";
  if (whole && s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear()) return s.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  return s.getFullYear() === e.getFullYear() ? `${fmtD(a)} – ${fmtD(b, true)}` : `${fmtD(a, true)} – ${fmtD(b, true)}`;
}
function makeP(from, to, compare, noPaid) {
  const all = daysBetween(from, to);
  let prev;
  if (compare === "year") prev = all.map(k => { const d = new Date(k + "T00:00:00"); d.setFullYear(d.getFullYear() - 1); return iso(d); });
  else prev = all.map(k => addDays(k, -all.length));
  const label = rangeLabel(from, to);
  return { kind: "custom", from, to, allDays: all, prevDays: prev, label, cover: ["SOCIAL MEDIA REPORT", label.toUpperCase()], month: to.slice(0, 7), word: "period", noPaid: !!noPaid };
}
function rbPeriod(doc, over) {
  const pr = over && over.preset && over.preset !== "report" ? over : doc.period || {};
  const [a, b] = presetRange(pr.preset, pr.from, pr.to);
  return makeP(a, b, doc.compare, doc.excludePaid);
}
function prevP(doc, P) {
  if (doc.compare === "none") return null;
  return makeP(P.prevDays[0], P.prevDays[P.prevDays.length - 1], "prev", P.noPaid);
}

/* ----- loading every brand a document uses ----- */
function docBrands(doc) {
  const ids = new Set(doc.brand ? [doc.brand] : []);
  doc.pages.forEach(p => p.elements.forEach(e => { if (e.type === "widget" && e.props.cfg.brand) ids.add(e.props.cfg.brand); }));
  return [...ids].map(id => (SMA.brands || []).find(b => b.id === id)).filter(Boolean);
}
async function ensureData(doc) {
  const bs = docBrands(doc);
  await Promise.all(bs.map(b => grpLoad(b, false)));
  await paidEnsure(doc);
}

/* ----- one model per brand and period, reused by every widget ----- */
const MODELS = new Map();
function brandOf(doc, cfg) { const id = (cfg && cfg.brand) || doc.brand; return (SMA.brands || []).find(b => b.id === id) || null; }
function verKey(b) { return [b.id, SMA.dataFor[b.id], SMA.metaFor[b.id], SMA.ytAllFor[b.id], SMA.extraFor[b.id], MENTIONS.length].join("|"); }
function model(b, P) {
  const k = verKey(b) + "|" + P.from + "|" + P.to + "|" + P.prevDays[0] + "|" + (P.noPaid ? 1 : 0) + "|" + JSON.stringify((SMA.extra[b.id] || {}).promoted || {}).length;
  if (!MODELS.has(k)) {
    if (MODELS.size > 60) MODELS.clear();
    let M = null;
    try { M = mrModel(b, P); } catch (e) { console.warn("report model", e); }
    MODELS.set(k, M);
  }
  return MODELS.get(k);
}
function listening(b, P, alertId) {
  const k = "L|" + verKey(b) + "|" + P.from + "|" + P.to + "|" + (alertId || "");
  if (!MODELS.has(k)) {
    const cfg = (b.extra || {}).config || {};
    const id = alertId || cfg.alert_id || "__brand__";
    let L = null;
    try { L = mrListening({ ...b, extra: { ...(b.extra || {}), config: { ...cfg, alert_id: id } } }, P, P.allDays); } catch (e) { console.warn("listening", e); }
    MODELS.set(k, L);
  }
  return MODELS.get(k);
}
function competitors(b, P) { try { return mrCompetitors(b, P); } catch (e) { return { groups: [] }; } }

/* ----- metric catalogue ----- */
const METRICS = {
  followers: { l: "Followers", f: p => p.followers, level: true },
  followers_gained: { l: "New followers", f: p => p.gained, series: ["New followers", "New subscribers"] },
  reach: { l: "Reach", f: p => p.reach, series: ["Reach"] },
  impressions: { l: "Impressions / views", f: p => p.impr, series: ["Views", "Impressions"] },
  engagements: { l: "Engagements", f: p => p.eng, series: ["Engagements"] },
  engagement_rate: { l: "Engagement rate", pct: true },
  video_views: { l: "Video views", f: p => p.videoViews },
  posts: { l: "Posts published", series: ["Posts"] },
  mentions: { l: "Mentions", listen: true },
  mention_reach: { l: "Mention reach", listen: true },
  positive: { l: "Positive sentiment", listen: true, pct: true },
  negative: { l: "Negative sentiment", listen: true, pct: true },
  net_sentiment: { l: "Net sentiment score", listen: true }
};
const PLATFORM_OPTS = [["all", "All platforms"], ["facebook", "Facebook"], ["instagram", "Instagram"], ["youtube", "YouTube"], ["linkedin", "LinkedIn"], ["x", "X"], ["tiktok", "TikTok"]];
const platsOf = (M, platform) => !M ? [] : M.plats.filter(p => platform === "all" || !platform || p.key === platform);
const sumN = arr => { const v = arr.filter(x => x != null); return v.length ? v.reduce((a, x) => a + (+x || 0), 0) : null; };

function postsOf(M, platform, campaign) {
  if (!M) return [];
  const c = String(campaign || "").trim().toLowerCase();
  return M.R.posts.filter(p => (platform === "all" || !platform || p.plat === platform) && (!c || (p.text + " " + p.title).toLowerCase().includes(c)));
}
function metricValue(doc, cfg, metric, P) {
  const b = brandOf(doc, cfg); if (!b) return null;
  const def = METRICS[metric] || METRICS.reach;
  if (def.listen) {
    const L = listening(b, P, cfg.alert); if (!L) return null;
    if (metric === "mentions") return L.cur.length;
    if (metric === "mention_reach") return L.reach;
    if (metric === "positive") return L.cur.length ? L.sp.p : null;
    if (metric === "negative") return L.cur.length ? L.sp.n : null;
    return L.cur.length ? L.sp.net : null;
  }
  const M = model(b, P);
  if (!M) return null;
  if (cfg.campaign && ["reach", "engagements", "posts", "engagement_rate"].includes(metric)) {   // campaign filter: from matching posts
    const ps = postsOf(M, cfg.platform, cfg.campaign);
    if (metric === "posts") return ps.length;
    const r = sumN(ps.map(p => p.reach)), e = sumN(ps.map(p => p.eng));
    return metric === "reach" ? r : metric === "engagements" ? e : r ? (e || 0) / r : null;
  }
  const ps = platsOf(M, cfg.platform);
  if (metric === "posts") return postsOf(M, cfg.platform).length;
  if (metric === "engagement_rate") { const e = sumN(ps.map(p => p.eng)), r = sumN(ps.map(p => p.reach)) || sumN(ps.map(p => p.impr)); return r ? (e || 0) / r : null; }
  return sumN(ps.map(def.f));
}
function metricCompare(doc, cfg, metric) {
  const P = rbPeriod(doc, cfg.period), Q = prevP(doc, P);
  const cur = metricValue(doc, cfg, metric, P);
  if (!Q || METRICS[metric] && METRICS[metric].level) return { cur, prev: null, chg: null, metric };
  const prev = metricValue(doc, cfg, metric, Q);
  const chg = cur == null || prev == null ? null : METRICS[metric] && (METRICS[metric].pct || metric === "net_sentiment") ? cur - prev : prev ? (cur - prev) / Math.abs(prev) : null;
  return { cur, prev, chg, metric, abs: METRICS[metric] && (METRICS[metric].pct || metric === "net_sentiment") };
}
/* daily series: one per platform (or summed) */
function dailySeries(doc, cfg, metric, split) {
  const b = brandOf(doc, cfg); const P = rbPeriod(doc, cfg.period);
  const days = P.allDays.filter(k => k <= iso(new Date()));
  if (!b) return { days, series: [] };
  const def = METRICS[metric] || METRICS.reach;
  if (def.listen) {
    const L = listening(b, P, cfg.alert); if (!L) return { days, series: [] };
    const vals = days.map(k => { const ms = L.cur.filter(m => m.day === k); return metric === "mention_reach" ? ms.reduce((a, m) => a + m.reach, 0) : ms.length; });
    return { days, series: [{ name: def.l, values: vals, color: doc.theme.accent }] };
  }
  const M = model(b, P); if (!M) return { days, series: [] };
  if (metric === "posts") {
    const by = {}; postsOf(M, cfg.platform, cfg.campaign).forEach(p => { const k = localDay(new Date(p.published)); (by[p.plat] = by[p.plat] || {})[k] = (by[p.plat][k] || 0) + 1; });
    const ser = Object.entries(by).map(([k, m]) => ({ name: (MRP[k] || { n: k }).n, key: k, values: days.map(d => m[d] || 0), color: PLAT_COLORS[k] }));
    return { days, series: split ? ser : [{ name: def.l, values: days.map((d, i) => ser.reduce((a, s) => a + s.values[i], 0)), color: doc.theme.accent }] };
  }
  const names = def.series || [];
  const ser = [];
  platsOf(M, cfg.platform).forEach(p => {
    const s = (p.charts || []).flatMap(c => c.series).find(x => names.includes(x.name));
    if (!s) return;
    const m = {}; (p.days || []).forEach((k, i) => m[k] = s.values[i]);
    ser.push({ name: p.name.replace(" (public data)", ""), key: p.key, values: days.map(k => m[k] ?? null), color: PLAT_COLORS[p.key] });
  });
  if (split) return { days, series: ser };
  return { days, series: ser.length ? [{ name: def.l, values: days.map((k, i) => { const v = ser.map(s => s.values[i]).filter(x => x != null); return v.length ? v.reduce((a, x) => a + x, 0) : null; }), color: doc.theme.accent }] : [] };
}
function byPlatform(doc, cfg, metric, P) {
  const b = brandOf(doc, cfg); P = P || rbPeriod(doc, cfg.period); const M = b && model(b, P); if (!M) return [];
  return M.plats.filter(p => !p.apify || !M.plats.some(q => q.key === p.key && !q.apify)).map(p => {
    const c = { ...cfg, platform: p.key };
    return { key: p.key, name: (MRP[p.key] || { n: p.name }).n, value: metricValue(doc, c, metric, P) };
  }).filter((x, i, a) => a.findIndex(y => y.key === x.key) === i);
}
function topPosts(doc, cfg) {
  const b = brandOf(doc, cfg); const P = rbPeriod(doc, cfg.period); const M = b && model(b, P);
  const ps = postsOf(M, cfg.platform, cfg.campaign).slice();
  const k = cfg.sort || "eng";
  ps.sort((a, c) => k === "date" ? (c.published < a.published ? -1 : 1) : ((c[k] || 0) - (a[k] || 0)));
  return ps.slice(0, cfg.limit || 5).map(p => ({ ...p, img: p.thumb ? thumbUrl(b.id, p.thumb) : p.pic }));
}
/* every post in the period, one per platform post or combined across platforms (same content posted on several networks) */
function postList(doc, cfg) {
  const b = brandOf(doc, cfg), P = rbPeriod(doc, cfg.period), M = b && model(b, P);
  if (!M) return [];
  const raw = postsOf(M, cfg.platform, cfg.campaign);
  const img = p => p.thumb ? thumbUrl(b.id, p.thumb) : p.pic;
  let list;
  if (cfg.combine) {
    const keep = new Set(raw.map(p => p.key + "|" + p.id));
    list = (M.R.groups || []).map(g => ({ g, ps: g.posts.filter(p => keep.has(p.key + "|" + p.id)) })).filter(x => x.ps.length).map(({ g, ps }) => ({
      plats: [...new Set(ps.map(p => p.plat))], published: ps.map(p => p.published).sort()[0], title: g.title, text: g.text,
      reach: ps.some(p => p.reach != null) ? ps.reduce((a, p) => a + (p.reach || 0), 0) : null, eng: ps.reduce((a, p) => a + (p.eng || 0), 0),
      paid: ps.some(p => p.paid), img: (g.thumb ? thumbUrl(b.id, g.thumb) : null) || ps.map(img).find(Boolean) || null }));
  } else list = raw.map(p => ({ plats: [p.plat], published: p.published, title: p.title, text: p.text, reach: p.reach, eng: p.eng, paid: p.paid, img: img(p) }));
  if (cfg.paid === "organic") list = list.filter(p => !p.paid); else if (cfg.paid === "paid") list = list.filter(p => p.paid);
  const s = cfg.sort || "date_asc";
  list.sort((a, c) => s === "date_desc" ? (c.published > a.published ? 1 : -1) : s === "eng" ? (c.eng || 0) - (a.eng || 0) : s === "reach" ? (c.reach || 0) - (a.reach || 0) : (a.published > c.published ? 1 : -1));
  return list;
}
function hashtags(doc, cfg) {
  const b = brandOf(doc, cfg); const P = rbPeriod(doc, cfg.period); if (!b) return [];
  if (cfg.source === "posts") {
    const M = model(b, P); const c = {};
    postsOf(M, cfg.platform, cfg.campaign).forEach(p => (p.text.match(/#[\p{L}\p{N}_]{2,40}/gu) || []).forEach(h => { const k = h.toLowerCase(); c[k] = (c[k] || 0) + 1; }));
    return Object.entries(c).sort((x, y) => y[1] - x[1]).slice(0, cfg.limit || 20);
  }
  const L = listening(b, P, cfg.alert); return L ? L.tags.slice(0, cfg.limit || 20) : [];
}

/* ===== SVG charts (sized to the element; crisp in PDF/PNG exports) ===== */
const cfmt = v => v == null ? "–" : Math.abs(v) >= 1000 ? compact(v) : (Math.round(v * 10) / 10).toLocaleString("en-IN");
function legendHTML(items, color) {
  return `<div class="rbc-leg">${items.map(i => `<span><i style="background:${i.color}"></i>${esc(i.name)}${i.extra ? ` <b>${esc(i.extra)}</b>` : ""}</span>`).join("")}</div>`;
}
function axisTicks(max) { const { step, top } = niceTicks(max > 0 ? max : 1); const t = []; for (let v = 0; v <= top + 1e-9; v += step) t.push(v); return { top, t }; }

function svgLine(o) {
  const { w, h, labels, series } = o;
  const leg = o.legend !== false && series.length > 1;
  const H = Math.max(60, h - (leg ? 26 : 0));
  const vals = series.flatMap(s => s.values).filter(v => v != null);
  if (!labels.length || !vals.length) return emptyChart(w, h);
  const { top, t } = axisTicks(Math.max(...vals));
  const L = Math.max(30, cfmt(top).length * 7 + 10), R = 10, T = 10, B = 22;
  const X = i => L + (labels.length < 2 ? (w - L - R) / 2 : (w - L - R) * i / (labels.length - 1));
  const Y = v => T + (H - T - B) * (1 - v / top);
  const every = Math.max(1, Math.ceil(labels.length / Math.max(2, Math.floor((w - L) / 58))));
  let g = t.map(v => `<line x1="${L}" x2="${w - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#ECEAF3"/><text x="${L - 6}" y="${Y(v) + 3.5}" text-anchor="end" font-size="10" fill="#8A85A3">${cfmt(v)}</text>`).join("");
  g += labels.map((l, i) => i % every ? "" : `<text x="${X(i)}" y="${H - 6}" text-anchor="middle" font-size="10" fill="#8A85A3">${esc(l)}</text>`).join("");
  const paths = series.map(s => {
    const pts = s.values.map((v, i) => v == null ? null : [X(i), Y(v)]);
    const segs = []; let cur = [];
    pts.forEach(p => { if (p) cur.push(p); else if (cur.length) { segs.push(cur); cur = []; } }); if (cur.length) segs.push(cur);
    return segs.map(sg => {
      const d = sg.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
      const area = o.area ? `<path d="${d} L${sg[sg.length - 1][0].toFixed(1)} ${Y(0)} L${sg[0][0].toFixed(1)} ${Y(0)} Z" fill="${s.color}" fill-opacity="${series.length > 1 ? .12 : .18}"/>` : "";
      return area + `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>` +
        (sg.length <= 31 ? sg.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.6" fill="#fff" stroke="${s.color}" stroke-width="1.6"/>`).join("") : "");
    }).join("");
  }).join("");
  return `<svg viewBox="0 0 ${w} ${H}" width="${w}" height="${H}" class="rbc-svg">${g}${paths}</svg>${leg ? legendHTML(series) : ""}`;
}
function svgBars(o) {
  const { w, h, labels, series } = o;
  const leg = o.legend !== false && series.length > 1;
  const H = Math.max(60, h - (leg ? 26 : 0));
  const vals = series.flatMap(s => s.values).filter(v => v != null);
  if (!labels.length || !vals.length) return emptyChart(w, h);
  if (o.horizontal) {
    const max = Math.max(...vals, 0) || 1, rowH = Math.min(34, (H - 4) / labels.length), lw = Math.min(w * .38, Math.max(...labels.map(l => String(l).length)) * 6.6 + 8);
    const bars = labels.map((l, i) => {
      const y = 2 + i * rowH, bh = Math.max(6, rowH * .62 / series.length);
      return `<text x="${lw - 6}" y="${y + rowH / 2 + 3.5}" text-anchor="end" font-size="10.5" fill="#4B4766">${esc(String(l).slice(0, 34))}</text>` +
        series.map((s, j) => { const v = s.values[i] || 0, bw = (w - lw - 54) * v / max; return `<rect x="${lw}" y="${y + rowH * .19 + j * bh}" width="${Math.max(1, bw)}" height="${bh - 1}" rx="3" fill="${s.colors ? s.colors[i] : s.color}"/><text x="${lw + bw + 5}" y="${y + rowH * .19 + j * bh + bh / 2 + 3.5}" font-size="10" fill="#4B4766">${cfmt(s.values[i])}</text>`; }).join("");
    }).join("");
    return `<svg viewBox="0 0 ${w} ${H}" width="${w}" height="${H}" class="rbc-svg">${bars}</svg>${leg ? legendHTML(series) : ""}`;
  }
  const { top, t } = axisTicks(Math.max(...vals));
  const L = Math.max(30, cfmt(top).length * 7 + 10), R = 8, T = 10, B = labels.length > 8 ? 34 : 22;
  const Y = v => T + (H - T - B) * (1 - v / top);
  const band = (w - L - R) / labels.length, gw = band * (labels.length > 20 ? .86 : .68), bw = gw / series.length;
  const every = Math.max(1, Math.ceil(labels.length / Math.max(2, Math.floor((w - L) / 44))));
  let g = t.map(v => `<line x1="${L}" x2="${w - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#ECEAF3"/><text x="${L - 6}" y="${Y(v) + 3.5}" text-anchor="end" font-size="10" fill="#8A85A3">${cfmt(v)}</text>`).join("");
  g += labels.map((l, i) => i % every ? "" : `<text x="${L + band * i + band / 2}" y="${H - (B > 22 ? 18 : 6)}" text-anchor="middle" font-size="10" fill="#8A85A3">${esc(String(l).slice(0, 14))}</text>`).join("");
  const bars = series.map((s, j) => s.values.map((v, i) => v == null ? "" : `<rect x="${(L + band * i + (band - gw) / 2 + j * bw).toFixed(1)}" y="${Y(v).toFixed(1)}" width="${Math.max(1, bw - 1.5).toFixed(1)}" height="${Math.max(0, Y(0) - Y(v)).toFixed(1)}" rx="${Math.min(4, bw / 3).toFixed(1)}" fill="${s.colors ? s.colors[i] : s.color}"/>`).join("")).join("");
  const vl = o.values && labels.length <= 12 ? series.map((s, j) => s.values.map((v, i) => v == null ? "" : `<text x="${(L + band * i + (band - gw) / 2 + j * bw + bw / 2).toFixed(1)}" y="${(Y(v) - 4).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#4B4766">${cfmt(v)}</text>`).join("")).join("") : "";
  return `<svg viewBox="0 0 ${w} ${H}" width="${w}" height="${H}" class="rbc-svg">${g}${bars}${vl}</svg>${leg ? legendHTML(series) : ""}`;
}
function svgPie(o) {
  const { w, h, items } = o;
  const tot = items.reduce((a, i) => a + Math.max(0, i.value || 0), 0);
  if (!tot) return emptyChart(w, h);
  const side = o.legend !== false && w > h * 1.35;
  const size = Math.max(60, Math.min(side ? w * .55 : w, h - (side || o.legend === false ? 0 : 22 * Math.ceil(items.length / 3))));
  const r = size / 2 - 4, cx = size / 2, cy = size / 2, ir = o.donut ? r * .62 : 0;
  let a0 = -Math.PI / 2;
  const arcs = items.filter(i => i.value > 0).map(i => {
    const a1 = a0 + 2 * Math.PI * i.value / tot, big = a1 - a0 > Math.PI ? 1 : 0;
    const p = (rr, a) => [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
    const [x0, y0] = p(r, a0), [x1, y1] = p(r, a1);
    let d;
    if (i.value / tot > .9999) d = `M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy}` + (ir ? ` M${cx - ir} ${cy} A${ir} ${ir} 0 1 0 ${cx + ir} ${cy} A${ir} ${ir} 0 1 0 ${cx - ir} ${cy}` : "");
    else if (ir) { const [x2, y2] = p(ir, a1), [x3, y3] = p(ir, a0); d = `M${x0} ${y0} A${r} ${r} 0 ${big} 1 ${x1} ${y1} L${x2} ${y2} A${ir} ${ir} 0 ${big} 0 ${x3} ${y3} Z`; }
    else d = `M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${big} 1 ${x1} ${y1} Z`;
    a0 = a1;
    return `<path d="${d}" fill="${i.color}" fill-rule="evenodd" stroke="#fff" stroke-width="1.5"/>`;
  }).join("");
  const center = o.donut && o.center ? `<text x="${cx}" y="${cy + 2}" text-anchor="middle" font-size="${Math.max(12, r * .34)}" font-weight="700" fill="#17132B">${esc(o.center)}</text>${o.sub ? `<text x="${cx}" y="${cy + r * .3}" text-anchor="middle" font-size="${Math.max(9, r * .14)}" fill="#6B6585">${esc(o.sub)}</text>` : ""}` : "";
  const leg = o.legend === false ? "" : legendHTML(items.map(i => ({ ...i, extra: o.pct !== false ? (i.value / tot * 100).toFixed(i.value / tot < .1 ? 1 : 0) + "%" : cfmt(i.value) })));
  return `<div class="rbc-pie${side ? " rbc-side" : ""}"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" class="rbc-svg">${arcs}${center}</svg>${leg}</div>`;
}
function emptyChart(w, h) { return `<div class="rbc-empty" style="height:${Math.max(40, h)}px">No data for this period</div>`; }

/* ===== Analytics widgets: catalogue, data settings and rendering ===== */
const SENT_C = { pos: "#22C55E", neu: "#F59E0B", neg: "#EF4444" };
const CNET = [["fb", "Facebook"], ["ig", "Instagram"], ["x", "X"], ["li", "LinkedIn"], ["yt", "YouTube"]];
const IC = {
  kpi: '<path d="M3 15h3V9H3zM8.5 15h3V5h-3zM14 15h3v-8h-3z"/>', line: '<path d="M2.5 14l4-5 3.5 3 5.5-7 2 2"/>', bar: '<path d="M3 16V9M8 16V4M13 16v-6M18 16V7"/>',
  pie: '<path d="M10 2.5a7.5 7.5 0 1 0 7.5 7.5H10z"/><path d="M12 1.5v6.5h6.5A6.5 6.5 0 0 0 12 1.5z"/>', donut: '<circle cx="10" cy="10" r="7"/><circle cx="10" cy="10" r="3"/>',
  area: '<path d="M2.5 15.5l4-6 4 3 6.5-8v11z"/>', table: '<rect x="2.5" y="3.5" width="15" height="13" rx="1.5"/><path d="M2.5 8h15M2.5 12h15M8 3.5v13"/>',
  compare: '<path d="M3 5h9M3 10h14M3 15h6"/>', sentiment: '<circle cx="10" cy="10" r="7.5"/><path d="M7 12c1.6 1.6 4.4 1.6 6 0M7.5 8h0M12.5 8h0"/>',
  competitor: '<path d="M6 3.5h8v4a4 4 0 0 1-8 0zM10 11.5V15M7 16.5h6M6 5H3.5c0 2 1 3 2.6 3.2M14 5h2.5c0 2-1 3-2.6 3.2"/>', sov: '<path d="M10 2.5v7.5l6 4.5A7.5 7.5 0 1 1 10 2.5z"/>',
  posts: '<rect x="2.5" y="3" width="15" height="14" rx="2"/><path d="M2.5 13l4-3.5 3 2.5 3-2 5 3.5"/>', mentions: '<path d="M3 4.5h14v9H8l-4 3v-3H3z"/>',
  tags: '<path d="M7 3l-2 14M15 3l-2 14M3.5 7.5h14M2.5 12.5h14"/>', growth: '<path d="M3 15.5l4.5-4.5 3 3L17 7.5M12.5 7.5H17V12"/>', geo: '<circle cx="10" cy="10" r="7.5"/><path d="M2.5 10h15M10 2.5c2.2 2.2 2.2 12.8 0 15M10 2.5c-2.2 2.2-2.2 12.8 0 15"/>',
  text: '<path d="M4 5V3.5h12V5M10 3.5v13M7.5 16.5h5"/>', heading: '<path d="M5 3.5v13M15 3.5v13M5 10h10"/>', subheading: '<path d="M4 6h12M4 10h12M4 14h7"/>',
  image: '<rect x="2.5" y="3.5" width="15" height="13" rx="2"/><circle cx="7" cy="8" r="1.5"/><path d="M2.5 14l4-4 3 3 3-2 5 3.5"/>', video: '<rect x="2.5" y="4" width="15" height="12" rx="2"/><path d="M8.5 7.5v5l4.5-2.5z"/>',
  header: '<rect x="2.5" y="3" width="15" height="14" rx="1.5"/><path d="M2.5 7h15"/>', footer: '<rect x="2.5" y="3" width="15" height="14" rx="1.5"/><path d="M2.5 13h15"/>',
  pagebreak: '<path d="M4 3v4h12V3M4 17v-4h12v4M2 10h3M8 10h4M15 10h3"/>', divider: '<path d="M2.5 10h15"/>', spacer: '<path d="M10 3v14M7 6l3-3 3 3M7 14l3 3 3-3"/>',
  container: '<rect x="3" y="3" width="14" height="14" rx="2.5" stroke-dasharray="2.5 2"/>', columns: '<rect x="2.5" y="3.5" width="6.5" height="13" rx="1.5"/><rect x="11" y="3.5" width="6.5" height="13" rx="1.5"/>',
  field: '<path d="M6 4c-2 0-2 1.5-2 3s-1 3-2 3c1 0 2 1.5 2 3s0 3 2 3M14 4c2 0 2 1.5 2 3s1 3 2 3c-1 0-2 1.5-2 3s0 3-2 3"/>', shape: '<circle cx="10" cy="10" r="7"/>'
};
const icon = (k, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${IC[k] || ""}</svg>`;

const WIDGETS = {
  kpi: { label: "KPI / Metric card", ic: "kpi", w: 200, h: 118, cfg: { metric: "reach", label: "", override: "", overrideChg: "" } },
  line: { label: "Line chart", ic: "line", w: 460, h: 260, cfg: { metric: "reach", split: true } },
  bar: { label: "Bar chart", ic: "bar", w: 460, h: 260, cfg: { metric: "engagements", mode: "platform", split: false, manual: "" } },
  pie: { label: "Pie chart", ic: "pie", w: 320, h: 260, cfg: { metric: "engagements", manual: "" } },
  donut: { label: "Donut chart", ic: "donut", w: 320, h: 260, cfg: { metric: "reach", manual: "" } },
  area: { label: "Area chart", ic: "area", w: 460, h: 260, cfg: { metric: "impressions", split: false } },
  table: { label: "Data table", ic: "table", w: 560, h: 220, cfg: { metrics: ["followers", "reach", "impressions", "engagements", "engagement_rate"] } },
  platcompare: { label: "Platform comparison", ic: "compare", w: 460, h: 250, cfg: { metric: "engagements", manual: "" } },
  sentiment: { label: "Sentiment analysis", ic: "sentiment", w: 360, h: 240, cfg: { alert: "", override: "" } },
  competitor: { label: "Competitor comparison", ic: "competitor", w: 520, h: 300, cfg: { net: "ig", group: "all", limit: 10 } },
  sov: { label: "Share of voice", ic: "sov", w: 360, h: 260, cfg: { basis: "followers", net: "ig", group: "all", limit: 6, alert: "", manual: "" } },
  topposts: { label: "Top performing posts", ic: "posts", w: 560, h: 330, cfg: { sort: "eng", limit: 3, campaign: "" } },
  postlist: { label: "Monthly posts", ic: "posts", w: 698, h: 600, cfg: { title: "Posts this period", layout: "cards", cols: 3, sort: "date_asc", paid: "all", combine: true, limit: 9, offset: 0, campaign: "" } },
  lrsec: { label: "Listening report section", ic: "mentions", w: 698, h: 360, cfg: { lsec: "mentions", lplat: "X", lhead: true, limit: 10, alert: "" } },
  topmentions: { label: "Top mentions", ic: "mentions", w: 520, h: 300, cfg: { sort: "reach", limit: 4, tone: "all", alert: "" } },
  hashtags: { label: "Top hashtags", ic: "tags", w: 360, h: 240, cfg: { source: "listening", limit: 15, style: "cloud", alert: "" } },
  growth: { label: "Audience growth", ic: "growth", w: 460, h: 260, cfg: {} },
  geo: { label: "Geographic insights", ic: "geo", w: 360, h: 260, cfg: { limit: 8, alert: "" } },
  xstats: { label: "X performance", ic: "kpi", w: 698, h: 440, cfg: { xshow: "all", limit: 5 } },
  contentmix: { label: "Content type mix", ic: "donut", w: 460, h: 330, cfg: { cby: "auto", platform: "all" } },
  contentcmp: { label: "Content type comparison", ic: "bar", w: 460, h: 330, cfg: { cby: "format", platform: "all" } },
  audience: { label: "Audience & demographics", ic: "geo", w: 698, h: 460, cfg: { showTitle: false, net: "instagram", ashow: "all", limit: 8 } },
  followcmp: { label: "Monthly follower comparison", ic: "growth", w: 698, h: 360, cfg: { showTitle: false, net: "facebook", months: 2, flayout: "side", fzero: false, fcolor: "" } },
  followtbl: { label: "Follower comparison table", ic: "table", w: 698, h: 220, cfg: { showTitle: false, nets: [], months: 2, thc1: "#000000", thc2: "#4285F4", tnum: "intl" } },
  pagecard: { label: "Brand page preview", ic: "posts", w: 698, h: 380, cfg: { showTitle: false, net: "facebook", pcover: true, pbio: true, pstats: true, pmeta: true, coverImg: "", picImg: "", bioText: "" } },
  compposts: { label: "Competitor posts", ic: "competitor", w: 698, h: 360, cfg: { net: "fb", cmetric: "eng", cstyle: "bars", group: "all", limit: 10 } }
};
const WIDGET_GROUPS = [["Metrics", ["kpi", "table", "platcompare", "growth", "followcmp", "followtbl", "audience"]], ["Charts", ["line", "bar", "area", "pie", "donut"]],
  ["Listening & competitors", ["lrsec", "sentiment", "topmentions", "hashtags", "geo", "competitor", "sov"]], ["Content", ["pagecard", "contentmix", "contentcmp", "postlist", "topposts"]], ["X (public data)", ["xstats"]]];

function manualRows(txt) {
  return String(txt || "").split(/\n/).map(l => l.split(/[,\t]/)).filter(a => a.length >= 2 && a[0].trim() && !isNaN(parseFloat(a[1]))).map(a => [a[0].trim(), parseFloat(a[1])]);
}
const fmtMetric = (metric, v) => v == null ? "–" : METRICS[metric] && METRICS[metric].pct ? pctf(v) : metric === "net_sentiment" ? (v > 0 ? "+" : "") + Math.round(v) : compact(v);
/* metric cards: text grows and shrinks with the box; the big number also fits the width */
function kpiFit(w, h, valHTML) {
  const s = Math.max(.55, Math.min(6, h / 90, w / 168));   // 1 at the default card (200 × 118 with its padding)
  const len = Math.max(2, String(valHTML).replace(/<[^>]*>/g, "").replace(/&[a-z#0-9]+;/gi, "x").length);
  const kv = Math.max(12, Math.min(30 * Math.max(s, Math.min(h / 90, 6)), w / (len * .64), h * .5));
  return { box: `style="--ks:${s.toFixed(3)};gap:${(3 * s).toFixed(1)}px"`, kv: `font-size:${kv.toFixed(1)}px;` };
}
/* grids of metric cards: each card's text follows the card's share of the box (designed at about 120 × 72 per card) */
function gridFit(w, h, n, cols, vals) {
  const g0 = 10; cols = Math.max(1, Math.min(cols, n || 1));
  while (cols > 1 && (w - g0 * (cols - 1)) / cols < 100) cols--;   // narrow box: fewer columns rather than squeezed cards
  const rows = Math.max(1, Math.ceil((n || 1) / cols));
  const cw = (w - g0 * (cols - 1)) / cols, chh = (h - g0 * (rows - 1)) / rows;
  const s = Math.max(.6, Math.min(4, chh / 72, cw / 120)), gap = g0 * Math.min(Math.max(s, .6), 1.8);
  const len = Math.max(2, ...(vals || []).map(v => String(v).replace(/<[^>]*>/g, "").replace(/&[a-z#0-9]+;/gi, "x").length));
  const kb = Math.max(10, Math.min(21 * s, (cw - 28 * s) / (len * .64), chh * .42));
  return `class="rbw-pgrid fit" style="--c:${cols};--ks:${s.toFixed(3)};--kb:${kb.toFixed(1)}px;gap:${gap.toFixed(1)}px;`;
}
function chgHTML(c) {
  if (!c || c.chg == null) return "";
  const up = c.chg >= 0, t = c.abs ? (up ? "+" : "") + (c.metric === "net_sentiment" ? Math.round(c.chg) + " pts" : (c.chg * 100).toFixed(1) + " pts") : (up ? "+" : "") + (c.chg * 100).toFixed(1) + "%";
  return `<span class="rbw-chg ${up ? "up" : "down"}">${up ? "↑" : "↓"} ${t}</span>`;
}

function renderWidget(el, doc) {
  const c = el.props.cfg, W = WIDGETS[el.props.kind];
  if (!W) return "";
  const pad = el.style.pad || 0, tH = c.showTitle && el.props.kind !== "kpi" ? 26 : 0;
  const iw = Math.max(40, el.w - pad * 2), ih = Math.max(30, el.h - pad * 2 - tH);
  const title = tH ? `<div class="rbw-t">${esc(c.title || W.label)}</div>` : "";
  let body = "";
  try { body = widgetBody(el, doc, c, iw, ih); } catch (e) { console.warn(e); body = `<div class="rbc-empty">This widget could not be drawn</div>`; }
  return title + `<div class="rbw-b" style="height:${ih}px">${body}</div>`;
}
function widgetBody(el, doc, c, w, h) {
  const k = el.props.kind;
  if (isPaidW(k)) return paidBody(el, doc, c, w, h);
  const b = brandOf(doc, c);
  if (!b && !(c.manual || c.override)) return `<div class="rbc-empty">Choose a brand for this report</div>`;
  const P = rbPeriod(doc, c.period);
  const met = METRICS[c.metric] || METRICS.reach;
  if (k === "kpi") {
    const cmp = c.override !== "" && c.override != null ? { cur: null, chg: c.overrideChg !== "" ? parseFloat(c.overrideChg) / 100 : null } : metricCompare(doc, c, c.metric);
    const val = c.override !== "" && c.override != null ? esc(c.override) : fmtMetric(c.metric, cmp.cur);
    const fit = kpiFit(w, h, val);
    return `<div class="rbw-kpi fit" ${fit.box}><div class="rbw-kl">${esc(c.label || (c.platform && c.platform !== "all" ? (MRP[c.platform] || { n: "" }).n + " " : "") + met.l)}</div><div class="rbw-kv" style="${fit.kv}color:${doc.theme.ink}">${val}</div>${chgHTML(cmp)}${cmp.prev != null ? `<div class="rbw-kp">vs ${fmtMetric(c.metric, cmp.prev)} previous ${doc.compare === "year" ? "year" : "period"}</div>` : ""}</div>`;
  }
  if (k === "line" || k === "area" || (k === "bar" && c.mode === "daily")) {
    const d = dailySeries(doc, c, c.metric, !!c.split);
    return (k === "bar" ? svgBars : svgLine)({ w, h, labels: d.days.map(x => fmtD(x)), series: d.series, area: k === "area" });
  }
  if (k === "bar" || k === "pie" || k === "donut" || k === "platcompare") {
    let rows = manualRows(c.manual).map(([n, v], i) => ({ name: n, value: v, color: PALETTE[i % PALETTE.length] }));
    let prev = null;
    if (!rows.length) {
      rows = byPlatform(doc, c, c.metric, P).filter(r => r.value != null).map(r => ({ name: r.name, value: r.value, color: PLAT_COLORS[r.key] || PALETTE[0], key: r.key }));
      if (k === "platcompare" && doc.compare !== "none") { const Q = prevP(doc, P); prev = rows.map(r => metricValue(doc, { ...c, platform: r.key }, c.metric, Q)); }
    }
    if (k === "pie" || k === "donut") return svgPie({ w, h, items: rows, donut: k === "donut", center: k === "donut" ? fmtMetric(c.metric, rows.reduce((a, r) => a + r.value, 0)) : "", sub: met.l });
    const series = [{ name: "This period", values: rows.map(r => r.value), colors: rows.map(r => r.color), color: doc.theme.accent }];
    if (prev && prev.some(v => v != null)) series.push({ name: doc.compare === "year" ? "Previous year" : "Previous period", values: prev, color: "#CFC9E6" });
    return svgBars({ w, h, labels: rows.map(r => r.name), series, horizontal: k === "platcompare", values: true, legend: series.length > 1 });
  }
  if (k === "table") {
    const ms = (c.metrics || []).filter(m => METRICS[m] && !METRICS[m].listen);
    const rows = byPlatform(doc, c, "reach", P).map(r => r.key);
    if (!rows.length) return `<div class="rbc-empty">No connected platforms for this brand</div>`;
    const tot = ms.map(m => metricValue(doc, { ...c, platform: "all" }, m, P));
    return `<table class="rbw-tbl"><thead><tr><th>Platform</th>${ms.map(m => `<th>${esc(METRICS[m].l)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr><td><span class="rbw-dot" style="background:${PLAT_COLORS[r] || "#999"}"></span>${esc((MRP[r] || { n: r }).n)}</td>${ms.map(m => `<td>${fmtMetric(m, metricValue(doc, { ...c, platform: r }, m, P))}</td>`).join("")}</tr>`).join("")}</tbody>
      ${rows.length > 1 ? `<tfoot><tr><td>All platforms</td>${tot.map((v, i) => `<td>${fmtMetric(ms[i], v)}</td>`).join("")}</tr></tfoot>` : ""}</table>`;
  }
  if (k === "sentiment") {
    const L = listening(b, P, c.alert);
    if (!L || !L.cur.length) return `<div class="rbc-empty">No listening mentions for this period</div>`;
    const it = [["Positive", L.sp.c.pos, SENT_C.pos], ["Neutral", L.sp.c.neu, SENT_C.neu], ["Negative", L.sp.c.neg, SENT_C.neg]].map(([n, v, col]) => ({ name: n, value: v, color: col }));
    return svgPie({ w, h, items: it, donut: true, center: Math.round(L.sp.p * 100) + "%", sub: "Positive" }) + `<div class="rbw-foot">${fmtInt(L.cur.length)} mentions · net sentiment ${L.sp.net > 0 ? "+" : ""}${L.sp.net}</div>`;
  }
  if (k === "competitor" || (k === "sov" && c.basis === "followers")) {
    const manual = k === "sov" ? manualRows(c.manual) : [];
    let rows;
    if (manual.length) rows = manual.map(([n, v]) => ({ name: n, v }));
    else {
      const C = competitors(b, P);
      rows = C.groups.filter(g => c.group === "all" || g.g === c.group).flatMap(g => g.rows).filter((r, i, a) => a.findIndex(x => x.name === r.name) === i)
        .map(r => ({ name: r.name, v: r[c.net], self: r.self })).filter(r => r.v != null).sort((x, y) => y.v - x.v);
    }
    if (!rows.length) return `<div class="rbc-empty">No competitor follower counts yet (Competitor Analysis)</div>`;
    if (k === "sov") {
      const top = rows.slice(0, c.limit || 6), rest = rows.slice(c.limit || 6).reduce((a, r) => a + r.v, 0);
      const it = top.map((r, i) => ({ name: r.name, value: r.v, color: r.self ? doc.theme.accent : PALETTE[(i + 1) % PALETTE.length] }));
      if (rest) it.push({ name: "Others", value: rest, color: "#CBD5E1" });
      return svgPie({ w, h, items: it, donut: true, center: "", legend: true });
    }
    const rs = rows.slice(0, c.limit || 10);
    return svgBars({ w, h, labels: rs.map(r => r.name), series: [{ name: CNET.find(x => x[0] === c.net)[1] + " followers", values: rs.map(r => r.v), colors: rs.map(r => r.self ? doc.theme.accent : "#B9B2D6") }], horizontal: true, legend: false });
  }
  if (k === "sov") {
    const manual = manualRows(c.manual);
    let it;
    if (manual.length) it = manual.map(([n, v], i) => ({ name: n, value: v, color: PALETTE[i % PALETTE.length] }));
    else {
      const L = listening(b, P, c.alert); if (!L || !L.cur.length) return `<div class="rbc-empty">No listening mentions for this period</div>`;
      const names = [b.name, ...competitors(b, P).groups.flatMap(g => g.rows).map(r => r.name)].filter((n, i, a) => n && a.indexOf(n) === i && !(/^self$/i.test(n)));
      const all = MENTIONS.filter(m => m.day >= P.from && m.day <= P.to);
      it = names.map((n, i) => { const re = new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s*"), "i"); return { name: n, value: i === 0 ? L.cur.length : all.filter(m => re.test(m.text)).length, color: i === 0 ? doc.theme.accent : PALETTE[i % PALETTE.length] }; })
        .filter(x => x.value > 0).slice(0, c.limit || 6);
    }
    return svgPie({ w, h, items: it, donut: true, center: "", legend: true });
  }
  if (k === "topposts") {
    const ps = topPosts(doc, c);
    if (!ps.length) return `<div class="rbc-empty">No posts in this period</div>`;
    const n = ps.length, wide = w / n > 150 && n <= 4;
    return `<div class="rbw-posts ${wide ? "cols" : "rows"}" style="--n:${n}">${ps.map(p => `<div class="rbw-post">${p.img ? `<img src="${esc(p.img)}" alt="" crossorigin="anonymous" referrerpolicy="no-referrer">` : `<div class="rbw-noimg">${esc((MRP[p.plat] || { a: "" }).a)}</div>`}
      <div class="rbw-pb"><div class="rbw-pm"><span class="rbw-chip" style="background:${PLAT_COLORS[p.plat] || "#555"}">${esc((MRP[p.plat] || { a: p.plat }).a)}</span>${p.paid ? `<span class="rbw-chip" style="background:#F59E0B">PAID</span>` : ""}${fmtD(localDay(new Date(p.published)), true)}</div>
      <div class="rbw-pt">${esc((p.title || p.text || "(No caption)").slice(0, 160))}</div>
      <div class="rbw-ps"><span><b>${p.reach == null ? "–" : compact(p.reach)}</b> ${p.plat === "youtube" || p.plat === "x" ? "views" : "reach"}</span><span><b>${compact(p.eng || 0)}</b> engagements</span></div></div></div>`).join("")}</div>`;
  }
  if (k === "postlist") {
    const all = postList(doc, c), from = Math.max(0, +c.offset || 0), n = Math.max(1, +c.limit || 9), ps = all.slice(from, from + n);
    if (!all.length) return `<div class="rbc-empty">No posts in this period${c.paid !== "all" ? " for this filter" : ""}</div>`;
    if (!ps.length) return `<div class="rbc-empty">No more posts: this period has ${all.length}</div>`;
    const range = `<div class="rbw-lrange">Posts ${from + 1}–${from + ps.length} of ${all.length}</div>`;
    const chips = p => p.plats.map(k => `<span class="rbw-chip" style="background:${PLAT_COLORS[k] || "#555"}">${esc((MRP[k] || { a: k }).a)}</span>`).join("") + (p.paid ? `<span class="rbw-chip" style="background:#F59E0B">PAID</span>` : "");
    const rate = p => p.reach ? pctf((p.eng || 0) / p.reach) : "–";
    if (c.layout === "table") {
      return `<table class="rbw-tbl rbw-ltbl"><thead><tr><th>Date</th><th>Platform</th><th>Post</th><th>Reach / views</th><th>Engagements</th><th>Rate</th></tr></thead><tbody>${ps.map(p => `<tr><td>${fmtD(localDay(new Date(p.published)))}</td><td>${chips(p)}</td><td class="t">${esc((p.title || p.text || "(No caption)").slice(0, 90))}</td><td>${p.reach == null ? "–" : compact(p.reach)}</td><td>${compact(p.eng || 0)}</td><td>${rate(p)}</td></tr>`).join("")}</tbody></table>` + range;
    }
    const cols = clamp(+c.cols || 3, 1, 5);
    return `<div class="rbw-lgrid" style="--c:${cols}">${ps.map(p => `<div class="rbw-lcard">${p.img ? `<img src="${esc(p.img)}" alt="" crossorigin="anonymous" referrerpolicy="no-referrer">` : `<div class="rbw-noimg">${esc((MRP[p.plats[0]] || { a: "" }).a)}</div>`}
      <div class="rbw-pb"><div class="rbw-pm">${chips(p)}<span>${fmtD(localDay(new Date(p.published)), true)}</span></div>
      ${p.title ? `<div class="rbw-pt b">${esc(p.title.slice(0, 90))}</div>` : ""}<div class="rbw-pt">${esc((p.text || (p.title ? "" : "(No caption)")).slice(0, 180))}</div>
      <div class="rbw-ps"><span><b>${p.reach == null ? "–" : compact(p.reach)}</b> reach</span><span><b>${compact(p.eng || 0)}</b> eng.</span><span><b>${rate(p)}</b></span></div></div></div>`).join("")}</div>` + range;
  }
  if (k === "topmentions") {
    const L = listening(b, P, c.alert);
    if (!L || !L.cur.length) return `<div class="rbc-empty">No listening mentions for this period</div>`;
    let ms = L.cur.filter(m => c.tone === "all" || labelOf(m) === c.tone);
    ms = ms.slice().sort((x, y) => c.sort === "date" ? (y.date > x.date ? 1 : -1) : y.reach - x.reach).slice(0, c.limit || 4);
    return `<div class="rbw-ments">${ms.map(m => { const l = labelOf(m); return `<div class="rbw-ment"><div class="rbw-mh"><b>${esc(m.author || "Unknown")}</b><span>${esc(m.platform)} · ${new Date(m.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span><span class="rbw-tone" style="background:${SENT_C[l]}">${esc(LABEL[l] || l)}</span></div><div class="rbw-mt">${esc(String(m.title || m.text || "").slice(0, 220))}</div><div class="rbw-mr">${compact(m.reach)} reach</div></div>`; }).join("")}</div>`;
  }
  if (k === "hashtags") {
    const tags = hashtags(doc, c);
    if (!tags.length) return `<div class="rbc-empty">No hashtags in this period</div>`;
    if (c.style === "bars") return svgBars({ w, h, labels: tags.map(t => t[0]), series: [{ name: "Uses", values: tags.map(t => t[1]), color: doc.theme.accent }], horizontal: true, legend: false });
    const max = tags[0][1];
    return `<div class="rbw-cloud">${tags.map(([t, n]) => `<span style="font-size:${(11 + 13 * n / max).toFixed(1)}px;opacity:${(.55 + .45 * n / max).toFixed(2)};color:${doc.theme.accent}">${esc(t)}</span>`).join("")}</div>`;
  }
  if (k === "xstats") return xstatsBody(doc, c, b, P, w, h);
  if (k === "pagecard") return pagecardBody(doc, c, b, w, h);
  if (k === "followcmp") return followcmpBody(doc, c, b, P, w, h);
  if (k === "followtbl") return followtblBody(doc, c, b, P, w, h);
  if (k === "lrsec") return lrsecBody(doc, c, b, P, w, h);
  if (k === "contentmix" || k === "contentcmp") { const M = model(b, P), ps = postsOf(M, c.platform, c.campaign);
    if (ps.length < 1) return `<div class="rbc-empty">No posts in this period</div>`;
    const by = c.cby === "category" || (c.cby === "auto" && ((((b.extra || {}).config || {}).categories) || []).length) ? "category" : "format", rows = contentRows(ps, by, b);
    if (by === "category" && !((((b.extra || {}).config || {}).categories) || []).length) return `<div class="rbc-empty">Add ${esc(b.name)}'s content categories in Brand › Settings › Report (e.g. "Nature: forest, river, #nature")</div>`;
    return k === "contentmix" ? contentMixHTML(rows, { w, h }) : contentCmpHTML(rows, { w, h }); }
  if (k === "audience" && net0(c) !== "youtube" && audNeeds(b) && !AUD_TRIED[b.id]) audEnsure(b).then(ch => { if (ch && ST && ST.doc) { renderStage(); renderNavSoon(); } });
  if (k === "audience") { const net = AUD_NETS.some(x => x[0] === c.net) ? c.net : "instagram", Au = audienceOf(b, net, (P.allDays[P.allDays.length - 1] || localDay(new Date())).slice(0, 7));
    if (!Au.has) return `<div class="rbc-empty">No ${esc(AUD_NETS.find(x => x[0] === net)[1])} audience data for ${esc(b.name)} yet: it arrives with the next sync${net === "facebook" ? " (cities and countries; age & gender can be typed in this element's Content tab)" : ""}, or type it in this element's Content tab.</div>`;
    return audienceHTML(Au, { w, h, show: c.ashow || "all", limit: clamp(+c.limit || 8, 3, 15) }); }
  if (k === "compposts") {
    const net = ["fb", "ig", "x"].includes(c.net) ? c.net : "fb", R = compContent(b, P.month, net), m = c.cmetric || "eng";
    if (!R) return `<div class="rbc-empty">No competitor ${(CPP.find(x => x[0] === net) || [])[1]} posts collected for ${esc(cmpMonthName(P.month))}: collect them in Competitor Analysis › Competitors' posts</div>`;
    const rows = R.rows.filter(r => c.group === "all" || !c.group || r.group === c.group || r.self).filter(r => r[m] != null).sort((x, y) => (y[m] || 0) - (x[m] || 0)).slice(0, clamp(+c.limit || 10, 1, 30));
    if (!rows.length) return `<div class="rbc-empty">No posts for this selection</div>`;
    const ml = (CPM.find(x => x[0] === m) || [m, m])[1];
    if (c.cstyle === "table") return `<table class="rbw-tbl rbw-ptbl"><thead><tr><th>Account</th><th>Posts</th><th>Engagements</th><th>Avg. / post</th><th>Rate</th><th>Views</th></tr></thead><tbody>${rows.map(r => `<tr${r.self ? ' style="font-weight:700;background:#F1FAEE"' : ""}><td class="t">${esc(r.name)}</td><td>${fmtInt(r.posts)}</td><td>${compact(r.eng || 0)}</td><td>${cpFmt("avg", r.avg)}</td><td>${cpFmt("rate", r.rate)}</td><td>${r.views == null ? "–" : compact(r.views)}</td></tr>`).join("")}</tbody></table>`;
    return svgBars({ w, h, labels: rows.map(r => r.name), series: [{ name: ml, values: rows.map(r => m === "rate" ? Math.round(r.rate * 10000) / 100 : Math.round(r[m] || 0)), colors: rows.map(r => r.self ? doc.theme.accent : "#B9B2D6") }], horizontal: true, values: true, legend: false });
  }
  if (k === "growth") {
    const d = dailySeries(doc, c, "followers_gained", true);
    const ser = d.series.map(s => { let a = 0; return { ...s, values: s.values.map(v => v == null ? (a || null) : (a += v)) }; });
    const fol = byPlatform(doc, c, "followers", P).filter(r => r.value != null && (!c.platform || c.platform === "all" || r.key === c.platform));   // only the chosen platform's legend
    const chartH = Math.max(60, h - (fol.length ? 30 : 0));
    return svgLine({ w, h: chartH, labels: d.days.map(x => fmtD(x)), series: ser }) +
      (fol.length ? `<div class="rbw-foot">${fol.map(r => `<span><i class="rbw-dot" style="background:${PLAT_COLORS[r.key] || "#999"}"></i>${esc(r.name)} <b>${compact(r.value)}</b></span>`).join("")}</div>` : "");
  }
  if (k === "geo") {
    const L = listening(b, P, c.alert);
    if (!L || !L.countries.length) return `<div class="rbc-empty">No location data for this period</div>`;
    const cs = L.countries.slice(0, c.limit || 8);
    return svgBars({ w, h, labels: cs.map(x => x[0]), series: [{ name: "Share of located mentions", values: cs.map(x => Math.round(x[2] * 1000) / 10), color: doc.theme.accent }], horizontal: true, legend: false });
  }
  return "";
}

const net0 = c => AUD_NETS.some(x => x[0] === c.net) ? c.net : "instagram";
/* Monthly follower comparison: the shared followCmp / followCmpHTML (app), at the element's size */
/* Listening report section: one section of Reports › Listening report (shared lrSections), for the element's alert and period */
function lrsecAlert(b, c) {
  const id = c.alert || (((b.extra || {}).config || {}).alert_id) || "";
  const nk = v => String(v || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  return (id && id !== "__brand__" ? S.alerts.find(a => a.id === id) : null) || brandAlert(b.name) || S.alerts.find(a => !String(a.brand || "").trim() && nk(a.name) === nk(b.name)) || null;
}
function lrsecModel(b, c, P) {
  const al = lrsecAlert(b, c); if (!al) return null;
  const today = iso(new Date()), days = P.allDays.filter(k => k <= today), pd = P.prevDays || [];
  const k = "LR|" + verKey(b) + "|" + al.id + "|" + P.from + "|" + P.to + "|" + MENTIONS.length + "|" + Object.keys(LR_AUD).join(",");
  if (!MODELS.has(k)) {
    const base = MENTIONS.filter(m => !isHidden(m) && matches(m, al));
    const cur = base.filter(m => m.day >= P.from && m.day <= P.to), prev = pd.length ? base.filter(m => m.day >= pd[0] && m.day <= pd[pd.length - 1]) : [];
    let R = null; try { R = lrSections(al, cur, prev, days.length ? days : P.allDays, pd.length > 0, [], () => { MODELS.clear(); if (ST && ST.doc) { renderStage(); renderNavSoon(); } }); } catch (e) { console.warn("lrsec", e); }
    MODELS.set(k, R && { al, R });
  }
  return MODELS.get(k);
}
function lrsecBody(doc, c, b, P, w, h) {
  const M = lrsecModel(b, c, P);
  if (!M) return `<div class="rbc-empty">No listening alert for ${esc(b.name)}: choose one in this element's Content tab, or add an alert for the brand in Listening & Mentions</div>`;
  const key = c.lsec === "inf" || c.lsec === "act" ? c.lsec + ":" + (c.lplat || "X") : c.lsec || "mentions";
  const s = M.R.sections.find(x => x.key === key);
  if (!s) return `<div class="rbc-empty">This section isn't available for ${esc(M.al.name)}</div>`;
  const html = s.key === "topmentions" && s.top ? s.top(clamp(+c.limit || 10, 1, 10)) : s.html;
  const W = WIDGETS.lrsec, ttl = c.title && c.title !== W.label ? c.title : s.title;
  return `<div class="lr-w" style="height:${h}px"><div class="lr-wi">${c.lhead !== false ? `<div class="lr-wh">${esc(ttl)}</div>` : ""}${html}</div></div>`;
}
/* a section is taller than its box (it depends on the data): shrink it to fit, widening it by the same factor */
function fitLr(root) {
  (root || document).querySelectorAll(".lr-w").forEach(box => {
    const inner = box.querySelector(":scope > .lr-wi"); if (!inner) return;
    inner.style.transform = ""; inner.style.width = "";
    const H = box.clientHeight; if (!H) return;
    const n0 = inner.offsetHeight; if (n0 <= H + 1) return;
    const sA = Math.max(.35, H / n0);   // shrink as it is (charts keep their shape, so this always fits)
    let sB = sA;   // or widen while shrinking, so text and tables wrap less (better for lists)
    for (let i = 0; i < 4; i++) { inner.style.width = (100 / sB).toFixed(2) + "%"; const n = inner.offsetHeight, nx = Math.min(1, H / n); if (Math.abs(nx - sB) < .005) { sB = nx; break; } sB = Math.max(.35, nx); }
    inner.style.width = (100 / sB).toFixed(2) + "%"; const fitsB = inner.offsetHeight * sB <= H + 1;
    const s = fitsB && sB > sA ? sB : sA;
    inner.style.width = s === sA ? "" : (100 / s).toFixed(2) + "%"; inner.style.transformOrigin = "0 0"; inner.style.transform = `scale(${s.toFixed(4)})`;
  });
}
/* Follower comparison table: months down the side, each platform's followers and % growth on the previous month */
function followtblNets(b, c, end, n) {
  const pick = (c.nets || []).filter(k => FOLLOW_NETS.some(x => x[0] === k));
  const ord = ["facebook", "instagram", "x", "youtube", "linkedin", "tiktok", "pinterest", "reddit"], nets = FOLLOW_NETS.slice().sort((p, q) => ord.indexOf(p[0]) - ord.indexOf(q[0]));
  return (pick.length ? nets.filter(x => pick.includes(x[0])) : nets.filter(([k]) => followCmp(b, k, end, n + 1).has));
}
function followtblBody(doc, c, b, P, w, h) {
  const end = P.allDays[P.allDays.length - 1] || localDay(new Date()), n = clamp(+c.months || 2, 1, 12);
  const nets = followtblNets(b, c, end, n);
  if (!nets.length) return `<div class="rbc-empty">No follower counts for ${esc(b.name)} in these months yet. Tick the platforms in this element's Content tab and type the missing counts there.</div>`;
  const nf = { in: v => Math.round(v).toLocaleString("en-IN"), intl: v => Math.round(v).toLocaleString("en-US"), plain: v => String(Math.round(v)), compact: v => compact(v) }[c.tnum] || (v => Math.round(v).toLocaleString("en-US"));
  const data = nets.map(([k, nl]) => ({ k, nl, F: followCmp(b, k, end, n + 1) }));
  const cols = 1 + nets.length * 2, fs = clamp(Math.min(w / (cols * 6.4), h / ((n + 2) * 2.5)), 7, 26), pad = Math.round(fs * .45);
  const bd = "1px solid #3a3a3a", cell = (x, st) => `<td style="border:${bd};padding:${pad}px ${Math.round(pad * .7)}px;text-align:center;${st || ""}">${x}</td>`;
  const h1 = c.thc1 || "#000000", h2 = c.thc2 || "#4285F4", tx = col => { const m = /^#([0-9a-f]{6})$/i.exec(col || ""); if (!m) return "#fff"; const v = parseInt(m[1], 16), L = .299 * (v >> 16) + .587 * (v >> 8 & 255) + .114 * (v & 255); return L > 160 ? "#111" : "#fff"; };
  const rows = [];
  for (let i = 1; i <= n; i++) {
    const tds = data.map(({ F }) => { const p = F.pts[i], q = F.pts[i - 1];
      const g = p && q && p.v != null && q.v != null && q.v ? (p.v - q.v) / q.v * 100 : null;
      return cell(p && p.v != null ? nf(p.v) : "–") + cell(g == null ? "–" : (g < 0 ? "-" : "") + Math.abs(g).toFixed(2) + "%"); }).join("");
    const p0 = data[0].F.pts[i];
    rows.push(`<tr>${cell(esc(p0.label), "white-space:nowrap")}${tds}</tr>`);
  }
  return `<table class="rbw-ftbl" style="width:100%;height:100%;border-collapse:collapse;table-layout:fixed;font-size:${fs.toFixed(1)}px;color:${doc.theme.ink || "#17132B"};background:#fff">
    <colgroup><col style="width:${(100 / (cols + .6) * 1.6).toFixed(2)}%">${data.map(() => "<col><col>").join("")}</colgroup>
    <thead><tr><td rowspan="2" style="border:${bd};text-align:center;padding:${pad}px">Month</td>${data.map(d => `<td colspan="2" style="border:${bd};background:${h1};color:${tx(h1)};text-align:center;padding:${pad}px">${esc(d.nl)}</td>`).join("")}</tr>
    <tr>${data.map(d => `<td style="border:${bd};background:${h2};color:${tx(h2)};text-align:center;padding:${pad}px ${Math.round(pad * .5)}px">${d.k === "youtube" ? "Subscribers" : "Followers"}</td><td style="border:${bd};background:${h2};color:${tx(h2)};text-align:center;padding:${pad}px ${Math.round(pad * .5)}px">% Growth</td>`).join("")}</tr></thead>
    <tbody>${rows.join("")}</tbody></table>`;
}
function followcmpBody(doc, c, b, P, w, h) {
  const net = FOLLOW_NETS.some(x => x[0] === c.net) ? c.net : "facebook", nl = FOLLOW_NETS.find(x => x[0] === net)[1];
  const F = followCmp(b, net, P.allDays[P.allDays.length - 1] || localDay(new Date()), clamp(+c.months || 2, 2, 12));
  if (!F.has) return `<div class="rbc-empty">No ${esc(nl)} follower history for ${esc(b.name)} in these months yet: type the counts in this element's Content tab (Manual counts). Daily snapshots are kept from now on.</div>`;
  return followCmpHTML(F, { w, h, color: c.fcolor || (doc.theme && doc.theme.accent), layout: c.flayout || "side", zero: !!c.fzero, hint: "Type the missing counts in this element's Content tab (Manual counts)." });
}

/* Brand page preview: the shared pageCardHTML (app) drawn at the element's size, with the platform mark */
function pagecardBody(doc, c, b, w, h) {
  const net = c.net || "facebook";
  if (!PG_TRIED[b.id + net] && pageNeeds(b, net)) pageEnsure(b, [net]).then(ch => { if (ch && ST && ST.doc) { renderStage(); renderNavSoon(); } });
  return pageCardHTML(b, c, w, h, { accent: doc.theme.accent, mark: (net, px) => { const I = SOCIAL_ICONS[net];
    return I ? `<svg viewBox="0 0 ${I.w} ${I.h}" style="position:absolute;top:${px(10)};right:${px(10)};width:${px(20)};height:${px(20)};z-index:2"><path fill="${I.c === "#000000" ? "#111" : I.c}" d="${I.d}"/></svg>` : ""; } });
}

/* X performance: the brand's own X posts (public data via Apify), the same figures as the X tab and the deck's X slide */
function xstatsBody(doc, c, b, P, w, h) {
  const xd = (SMA.extra[b.id] || {}).x || {};
  if (!(xd.posts || []).length && (xd.profile || {}).followers == null) return `<div class="rbc-empty">No X data for ${esc(b.name)} yet: add the X handle in the brand's Settings › Apify integration and sync</div>`;
  const today = iso(new Date()), days = P.allDays.filter(k => k <= today), Q = prevP(doc, P);
  const X = xStats(b, days, Q ? Q.allDays : []), cc = X.cur, pp = X.prv, show = c.xshow || "all";
  const chg = (a, z) => X.hasPrev && a != null && z ? chgHTML({ chg: (a - z) / Math.abs(z), metric: "x" }) : "";
  const K = [["Followers", X.fNow == null ? "–" : compact(X.fNow), X.gained != null ? `<span class="rbw-sub" style="display:block">${X.gained >= 0 ? "+" : ""}${fmtInt(X.gained)} in period</span>` : ""],
    ["Posts", fmtInt(cc.posts), chg(cc.posts, pp.posts)], ["Views", compact(cc.views), chg(cc.views, pp.views)], ["Engagements", compact(cc.engagements), chg(cc.engagements, pp.engagements)],
    ["Engagement rate", X.er(cc) != null ? pctf(X.er(cc)) : "–", ""], ["Avg. views / post", cc.posts ? compact(cc.views / cc.posts) : "–", ""],
    ["Likes", compact(cc.likes), chg(cc.likes, pp.likes)], ["Reposts", compact(cc.reposts), chg(cc.reposts, pp.reposts)], ["Replies", compact(cc.replies), chg(cc.replies, pp.replies)], ["Bookmarks", compact(cc.bookmarks), chg(cc.bookmarks, pp.bookmarks)]];
  const kpiH = show === "kpis" ? Math.max(60, h - 24) : 150;
  const kpis = `<div ${gridFit(w, kpiH, K.length, 5, K.map(x => x[1]))}height:${kpiH}px;align-content:stretch">${K.map(([l, v, x]) => `<div class="rbw-pcard" style="--a:#111"><i>${l}</i><b>${v}</b>${x || ""}</div>`).join("")}</div>`;
  const top = X.top.slice(0, clamp(+c.limit || 5, 1, 15));
  const table = top.length ? `<table class="rbw-tbl rbw-ptbl"><thead><tr><th>Post</th><th>Date</th><th>Views</th><th>Eng.</th><th>Rate</th></tr></thead><tbody>${top.map(t => `<tr><td class="t">${esc((t.text || "").slice(0, 90))}</td><td>${fmtD(localDay(new Date(t.published)))}</td><td>${t.views == null ? "–" : compact(t.views)}</td><td>${compact(t.eng)}</td><td>${t.views ? pctf(t.eng / t.views) : "–"}</td></tr>`).join("")}</tbody></table>` : `<div class="rbc-empty">No X posts in this period</div>`;
  const chart = (hh, ww) => cc.views ? svgBars({ w: ww || w, h: hh, labels: days.map(x => fmtD(x)), series: [{ name: "Views (by post date)", values: days.map(k => (X.daily[k] || {}).views || 0), color: "#111111" }], legend: false }) : `<div class="rbc-empty" style="height:${hh}px">No views on posts from this period</div>`;
  const handle = `<div class="rbw-sub" style="display:block;margin-bottom:6px">X · @${esc(X.prof.handle || "")} · the brand's own posts (public data)</div>`;
  /* single sections, so each can be placed on its own */
  const big = (label, v, sub2) => { const fit = kpiFit(w, h > 170 ? 110 : h, v);
    return `<div class="rbw-kpi fit" ${fit.box.replace('style="', 'style="height:auto;padding:4px 0;')}><div class="rbw-kl">${label}</div><div class="rbw-kv" style="${fit.kv}color:${doc.theme.ink || "#17132B"}">${v}</div>${sub2 || ""}</div>`; };
  const perDay = (f, hh, colr, name) => (cc[f] ? svgBars({ w, h: hh, labels: days.map(x => fmtD(x)), series: [{ name, values: days.map(k => (X.daily[k] || {})[f] || 0), color: colr }], legend: false }) : `<div class="rbc-empty" style="height:${hh}px">No ${name.toLowerCase()} in this period</div>`);
  const prevLine = (a, z, fmt) => X.hasPrev && z != null ? `<span class="rbw-sub" style="display:block">Previous period: ${fmt(z)}</span>` : "";
  const room = h > 170, ch = Math.max(70, h - 92);
  if (show === "followers") return big("Total followers", X.fNow == null ? "–" : fmtInt(X.fNow), X.gained != null ? `<span class="rbw-sub" style="display:block">${X.gained >= 0 ? "+" : ""}${fmtInt(X.gained)} in period</span>` : X.fNow == null ? `<span class="rbw-sub" style="display:block">No count for this period: type it in a follower comparison element (X)</span>` : `<span class="rbw-sub" style="display:block">@${esc(X.prof.handle || "")}</span>`);
  if (show === "posts") return big("Posts", fmtInt(cc.posts), chg(cc.posts, pp.posts) + prevLine(cc.posts, pp.posts, fmtInt)) + (room ? perDay("posts", ch, "#111111", "Posts") : "");
  if (show === "views") return (room ? `<div class="rbw-sub" style="display:block;margin-bottom:4px">By post date · total <b>${compact(cc.views)}</b>${chg(cc.views, pp.views)}</div>` + perDay("views", Math.max(70, h - 24), "#111111", "Views") : big("Views", compact(cc.views), chg(cc.views, pp.views)));
  if (show === "engagement") return big("Engagements", compact(cc.engagements), chg(cc.engagements, pp.engagements) + `<span class="rbw-sub" style="display:block">${compact(cc.likes)} likes · ${compact(cc.reposts)} reposts · ${compact(cc.replies)} replies · ${compact(cc.bookmarks)} bookmarks</span>`) + (room ? perDay("engagements", Math.max(60, ch - 20), "#1D9BF0", "Engagements") : "");
  if (show === "er") { const e1 = X.er(cc), e0 = X.er(pp);
    return big("Engagement rate", e1 != null ? pctf(e1) : "–", (X.hasPrev && e1 != null && e0 != null ? chgHTML({ chg: e0 ? (e1 - e0) / e0 : null, metric: "x" }) : "") + `<span class="rbw-sub" style="display:block">Engagements ÷ views${e0 != null && X.hasPrev ? " · previous " + pctf(e0) : ""}</span>`)
      + (room ? (() => { const v = days.map(k => { const o = X.daily[k] || {}; return o.views ? Math.round(o.engagements / o.views * 10000) / 100 : 0; }); return v.some(Boolean) ? svgBars({ w, h: Math.max(60, ch - 20), labels: days.map(x => fmtD(x)), series: [{ name: "Engagement rate %", values: v, color: "#7C3AED" }], legend: false }) : ""; })() : ""); }
  if (show === "kpis") return handle + kpis;
  if (show === "chart") return handle + chart(Math.max(80, h - 22));
  if (show === "top") return handle + table;
  const kh = 150, rest = Math.max(120, h - kh - 34);
  const cw = Math.floor((w - 12) / 2.2);
  return handle + kpis + `<div style="display:grid;grid-template-columns:${cw}px 1fr;gap:12px;margin-top:10px;height:${rest}px"><div style="overflow:hidden">${chart(rest, cw)}</div><div style="overflow:hidden">${table}</div></div>`;
}

/* data settings shown in the right panel for each widget */
function widgetFields(k) {
  if (isPaidW(k)) return paidFields(k);
  const per = ["period"], brand = ["brand"];
  const F = {
    kpi: [...brand, "platform", "metric", "campaign", ...per, "label", "override", "overrideChg"],
    line: [...brand, "platform", "metric", "split", "campaign", ...per], area: [...brand, "platform", "metric", "split", "campaign", ...per],
    bar: [...brand, "mode", "platform", "metric", "split", ...per, "manual"], pie: [...brand, "metric", ...per, "manual"], donut: [...brand, "metric", ...per, "manual"],
    table: [...brand, "metrics", ...per], platcompare: [...brand, "metric", ...per, "manual"], sentiment: [...brand, "alert", ...per],
    competitor: [...brand, "net", "group", "limit"], sov: [...brand, "basis", "net", "group", "alert", "limit", ...per, "manual"],
    topposts: [...brand, "platform", "sort", "limit", "campaign", ...per],
    postlist: [...brand, "platform", "paidf", "layout", "cols", "lsort", "limit", "offset", "combine", "campaign", ...per], topmentions: [...brand, "alert", "tone", "msort", "limit", ...per], lrsec: [...brand, "alert", "lsec", "lplat", "lhead", "llimit", ...per],
    hashtags: [...brand, "source", "platform", "alert", "style", "limit", ...per], growth: [...brand, "platform", ...per], geo: [...brand, "alert", "limit", ...per],
    xstats: [...brand, "xshow", "limit", ...per],
    pagecard: [...brand, "pnet", "pparts", "pimgs"],
    followcmp: [...brand, "fnet", "fmonths", "fmanual", "flayout", "fcolor", "fzero"],
    followtbl: [...brand, "tnets", "tmonths", "tnum", "thc1", "thc2", "tmanual"],
    audience: [...brand, "anet", "ashow", "limit", "aman"],
    contentmix: [...brand, "platform", "cby", "campaign", ...per], contentcmp: [...brand, "platform", "cby", "campaign", ...per],
    compposts: [...brand, "net3", "cmetric", "cstyle", "group", "limit", ...per]
  };
  return F[k] || brand;
}

/* ===== Predefined templates (built from the same elements, so they fill with each brand's data) ===== */
function T(doc) {
  const A = doc.theme.accent;
  const w = (kind, x, y, ww, hh, cfg, extra) => { const e = makeEl(kind, doc, [x, y]); e.w = ww; e.h = hh; Object.assign(e.props.cfg, cfg || {}); if (extra) Object.assign(e, extra); return e; };
  const t = (kind, x, y, ww, hh, html, p) => { const e = makeEl(kind, doc, [x, y]); e.w = ww; e.h = hh; e.props.html = html; Object.assign(e.props, p || {}); return e; };
  const box = (x, y, ww, hh, st) => { const e = makeEl("container", doc, [x, y]); e.w = ww; e.h = hh; Object.assign(e.style, st || {}); return e; };
  const img = (x, y, ww, hh, src, p) => { const e = makeEl("image", doc, [x, y]); e.w = ww; e.h = hh; e.props.src = src; Object.assign(e.props, p || {}); e.style.radius = 0; return e; };
  const page = (name, els, opt) => Object.assign(newPage(name), { elements: els }, opt || {});
  const b = SMA.brands.find(x => x.id === doc.brand);
  const logo = b && b.logo ? logoUrl(b) : "";
  const cover = (title, sub) => page("Cover", [
    box(0, 0, 794, 1123, { bg: "#17123A", radius: 0, borderW: 0 }),
    box(0, 0, 794, 560, { bg: A, radius: 0, borderW: 0 }),
    box(540, 380, 340, 340, { bg: "#FFFFFF", radius: 999, borderW: 0 }),
    ...(logo ? [img(578, 470, 200, 160, logo, { fit: "contain" })] : [t("heading", 566, 500, 212, 100, "{{brand_name}}", { color: "#17123A", align: "center", size: 24, valign: "middle", lh: 1.15 })]),
    t("text", 64, 150, 480, 30, "{{agency_name}} · {{client_name}}", { color: "#E9E3FF", size: 15, weight: 600 }),
    t("heading", 64, 196, 460, 170, title, { color: "#FFFFFF", size: 38, lh: 1.12 }),
    t("subheading", 64, 380, 460, 36, sub || "{{reporting_period}}", { color: "#FFFFFF", size: 22, weight: 500 }),
    t("text", 64, 1020, 500, 28, "Prepared on {{generated_date}}", { color: "#A9A3C9", size: 13 })
  ], { header: "hide", footer: "hide", bg: "#17123A" });
  const H = (txt, y) => t("heading", 48, y || 92, 698, 44, txt, { size: 26 });
  /* X page for brands that collect X (Settings › Apify integration): the brand's own posts only */
  const xOn = !!(b && ((((b.extra || {}).config || {}).apify || {}).x || ((((SMA.extra[b.id] || {}).x || {}).posts) || []).length));
  /* X in sections: total followers, posts, engagement, engagement rate, views per day, top posts */
  const xPage = title => xOn ? [page("X", [H(title || "X performance"),
    ...[["followers", "Total followers"], ["posts", "Posts"], ["engagement", "Engagement"], ["er", "Engagement rate"]].map(([k, l], i) => w("xstats", 48 + i * 178, 146, 164, 150, { xshow: k, title: l, showTitle: false })),
    w("xstats", 48, 312, 698, 260, { xshow: "views", title: "Views per day", showTitle: true }),
    w("xstats", 48, 588, 698, 330, { xshow: "top", title: "Top posts", showTitle: true, limit: 6 })])] : [];
  /* Brand pages: how each connected page looks now (two per page) */
  const pgNets = b ? PAGE_NETS.map(x => x[0]).filter(k => pageProfile(b, k) || pageNeeds(b, k)) : [];
  const pagesPage = title => { const out = []; for (let i = 0; i < pgNets.length; i += 2) out.push(page(pgNets.length > 2 ? `Brand pages ${i / 2 + 1}` : "Brand pages",
    [H(title + (pgNets.length > 2 ? ` (${i / 2 + 1}/${Math.ceil(pgNets.length / 2)})` : "")), ...pgNets.slice(i, i + 2).map((k, j) => isLand(doc) ? w("pagecard", 48 + j * 356, 150, 342, 400, { net: k }) : w("pagecard", 48, 150 + j * 400, 698, 380, { net: k }))])); return out; };
  /* Follower growth: reporting month vs previous month (months: 4 for a quarter), one element per platform the brand has, two per page */
  const fNets = b ? FOLLOW_NETS.filter(([k]) => followerSources(b, k).some(S => S.now != null) || ((((SMA.extra[b.id] || {}).follow_manual || {})[k]) && Object.keys(SMA.extra[b.id].follow_manual[k]).length)) : [];
  const followPage = (title, months) => { const out = [];
    if (isLand(doc)) return fNets.map(([k, nl]) => page("Follower growth · " + nl, [H(title + " · " + nl), w("followcmp", 48, 150, 698, 390, { net: k, months: months || 2, showTitle: false })])); for (let i = 0; i < fNets.length; i += 2) out.push(page(fNets.length > 2 ? `Follower growth ${i / 2 + 1}` : "Follower growth",
    [H(title + (fNets.length > 2 ? ` (${i / 2 + 1}/${Math.ceil(fNets.length / 2)})` : "")), ...fNets.slice(i, i + 2).map(([k, nl], j) => w("followcmp", 48, 150 + j * 420, 698, 390, { net: k, months: months || 2, showTitle: true, title: nl + " · Growth percentage" }))])); return out; };
  /* Audience: one page per platform with audience data (Facebook, Instagram followers; YouTube viewers) */
  const aNets = b ? AUD_NETS.filter(([k]) => audienceOf(b, k, "9999-12").has || (k === "facebook" && b.meta && b.meta.page_connected) || (k === "instagram" && b.meta && b.meta.ig_id)) : [];
  const audPage = title => aNets.map(([k, nl]) => page("Audience · " + nl, [H(title + " · " + nl), w("audience", 48, 150, 698, isLand(doc) ? 430 : 620, { net: k, ashow: "all" })]));
  const kpis = (y, list, cfg) => list.map((m, i) => w("kpi", 48 + i * 178, y, 164, 118, { metric: m, ...(cfg || {}) }));
  return {
    monthly: () => ({
      period: { preset: "last_month" }, pages: [
        cover("{{report_title}}"),
        ...pagesPage("Our pages"),
        page("Executive summary", [H("Executive summary"),
          t("text", 48, 142, 698, 70, "{{brand_name}}'s social media performance for {{reporting_period}}. Summarise the highlights here: reach, engagement, audience growth and how people talked about the brand."),
          ...kpis(226, ["reach", "engagements", "engagement_rate", "followers_gained"]),
          w("line", 48, 364, 430, 290, { title: "Reach trend", metric: "reach", split: true }), w("sentiment", 492, 364, 254, 290, { title: "Sentiment" }),
          w("table", 48, 670, 698, 230, { title: "Platform-wise performance" }),
          t("text", 48, 918, 698, 80, "Key takeaways: add your commentary for the client here.", { color: "#5B5675" })]),
        page("Platforms", [H("Platform performance"), w("platcompare", 48, 146, 698, 270, { title: "Engagements by platform", metric: "engagements" }),
          w("area", 48, 430, 698, 270, { title: "Impressions / views per day", metric: "impressions", split: true }),
          w("donut", 48, 716, 340, 280, { title: "Reach share", metric: "reach" }), w("growth", 402, 716, 344, 280, { title: "Audience growth" })]),
        ...followPage("Follower growth"),
        ...audPage("Audience"),
        page("Content mix", [H("Content type mix"), w("contentmix", 48, 150, 340, 330, { title: "Content type mix", showTitle: true }), w("contentcmp", 402, 150, 344, 330, { title: "Video vs photo (avg)", showTitle: true })]),
        page("Top content", [H("Top performing posts"), w("topposts", 48, 146, 698, 380, { title: "Top posts by engagement", limit: 3 }),
          w("bar", 48, 542, 698, 270, { title: "Posts published per day", metric: "posts", mode: "daily", split: true })]),
        page("All posts", [H("All posts this month"), w("postlist", 48, 146, 698, 900, { showTitle: false, limit: 9, cols: 3 })]),
        ...xPage("X performance"),
        ...(b && b.meta && b.meta.can_read_ads ? [page("Paid performance", [H("Paid performance"), w("paidsummary", 48, 146, 698, 210, { showTitle: false }),
          w("paidtrend", 48, 372, 430, 270, { title: "Amount spent per day", showTitle: true }), w("paidplace", 492, 372, 254, 270, { title: "Where the ads ran", showTitle: true, pstyle: "bars" }),
          w("paidtable", 48, 658, 698, 330, { title: "Campaigns", showTitle: true, limit: 8 })])] : []),
        page("Listening", [H("Social listening"), ...kpis(146, ["mentions", "mention_reach", "positive", "net_sentiment"]),
          w("topmentions", 48, 282, 698, 360, { title: "Top mentions", limit: 4 }), w("hashtags", 48, 658, 340, 290, { title: "Top hashtags" }), w("geo", 402, 658, 344, 290, { title: "Where mentions came from" })])
      ]
    }),
    weekly: () => ({
      period: { preset: "last_7" }, pages: [
        page("Week at a glance", [H("Weekly performance · {{reporting_period}}"), ...kpis(146, ["reach", "impressions", "engagements", "followers_gained"]),
          w("line", 48, 282, 698, 300, { title: "Engagements per day", metric: "engagements", split: true }), w("table", 48, 598, 698, 220, { title: "By platform" }),
          t("text", 48, 836, 698, 120, "This week: note wins, issues and next week's plan.", { color: "#5B5675" })]),
        page("Content mix", [H("Content type mix this week"), w("contentmix", 48, 150, 340, 330, { title: "Content type mix", showTitle: true }), w("contentcmp", 402, 150, 344, 330, { title: "Video vs photo (avg)", showTitle: true })]),
        page("Content", [H("Top posts this week"), w("topposts", 48, 146, 698, 380, { title: "Top posts", limit: 3 }), w("sentiment", 48, 542, 340, 280), w("topmentions", 402, 542, 344, 400, { limit: 3 })]),
        ...xPage("X this week"),
        ...pagesPage("Our pages")
      ]
    }),
    campaign: () => ({
      period: { preset: "last_30" }, pages: [
        cover("Campaign performance report", "Campaign #YourHashtag · {{reporting_period}}"),
        page("Campaign results", [H("Campaign results"), t("text", 48, 142, 698, 48, "Results for posts containing the campaign hashtag. Change the hashtag in each widget's Campaign setting.", { color: "#5B5675" }),
          ...kpis(204, ["posts", "reach", "engagements", "engagement_rate"], { campaign: "#YourHashtag" }),
          w("topposts", 48, 340, 698, 380, { title: "Campaign posts", campaign: "#YourHashtag", limit: 3 }),
          w("platcompare", 48, 736, 698, 250, { title: "Engagements by platform", metric: "engagements" })])
      ]
    }),
    competitor: () => ({
      period: { preset: "last_month" }, pages: [
        cover("Competitor analysis"),
        page("Followers", [H("Competitor comparison"), w("competitor", 48, 146, 698, 400, { title: "Instagram followers", net: "ig" }), w("competitor", 48, 562, 698, 400, { title: "Facebook followers", net: "fb" })]),
        page("Share of voice", [H("Share of voice"), w("sov", 48, 146, 340, 330, { title: "Instagram audience share", net: "ig" }), w("sov", 402, 146, 344, 330, { title: "Share of mentions", basis: "mentions" }),
          w("competitor", 48, 492, 698, 400, { title: "YouTube subscribers", net: "yt" })])
      ]
    }),
    sentiment: () => ({
      period: { preset: "last_month" }, pages: [
        cover("Brand sentiment report"),
        page("Sentiment", [H("Brand sentiment"), ...kpis(146, ["mentions", "positive", "negative", "net_sentiment"]),
          w("sentiment", 48, 282, 340, 300, { title: "Sentiment split" }), w("line", 402, 282, 344, 300, { title: "Mentions per day", metric: "mentions", split: false }),
          w("topmentions", 48, 598, 340, 400, { title: "Most positive", tone: "pos", limit: 3 }), w("topmentions", 402, 598, 344, 400, { title: "Most negative", tone: "neg", limit: 3 })])
      ]
    }),
    listenfull: () => {
      const L = (sec, x, y, ww, hh, cfg) => w("lrsec", x, y, ww, hh, { lsec: sec, showTitle: false, lhead: true, ...(cfg || {}) });
      const srcs = ["X", "Instagram", "Facebook", "News/Blogs"];
      return { period: { preset: "last_30" }, pages: [
        cover("Social listening report"),
        page("Mentions & sentiment", [L("mentions", 48, 70, 698, 440), L("sentiment", 48, 525, 698, 470)]),
        page("Audience", [L("gender", 48, 70, 698, 225), L("countries", 48, 310, 698, 455), L("languages", 48, 780, 698, 270)]),
        page("Reach & age", [L("reach", 48, 70, 698, 500), L("age", 48, 590, 698, 420)]),
        page("Regions & topics", [L("regions", 48, 70, 698, 470), L("cloud", 48, 560, 698, 460)]),
        page("Top mentions", [L("topmentions", 48, 70, 698, 980)]),
        page("Top influencers", [L("influencers", 48, 70, 698, 640), L("accounts", 48, 740, 698, 230)]),
        page("Sources", [L("srcmentions", 48, 70, 698, 420), L("srcreach", 48, 520, 698, 420)]),
        page("Most active", [L("active", 48, 70, 698, 640)]),
        ...srcs.map(pl => page(pl, [L("inf", 48, 70, 698, 470, { lplat: pl }), L("act", 48, 570, 698, 470, { lplat: pl })]))
      ] };
    },
    listening: () => ({
      period: { preset: "last_30" }, pages: [
        cover("Social listening report"),
        page("Overview", [H("Listening overview"), ...kpis(146, ["mentions", "mention_reach", "positive", "net_sentiment"]),
          w("area", 48, 282, 698, 280, { title: "Mentions per day", metric: "mentions" }), w("hashtags", 48, 578, 340, 300, { title: "Top hashtags" }), w("geo", 402, 578, 344, 300, { title: "Countries" })]),
        page("Conversations", [H("Top conversations"), w("topmentions", 48, 146, 698, 520, { title: "Top mentions by reach", limit: 5 }), w("sov", 48, 682, 340, 300, { title: "Share of voice", basis: "mentions" }), w("sentiment", 402, 682, 344, 300)])
      ]
    }),
    quarterly: () => ({
      period: { preset: "last_quarter" }, pages: [
        cover("Quarterly marketing report"),
        ...pagesPage("Our pages"),
        page("Quarter summary", [H("Quarter at a glance"), ...kpis(146, ["reach", "engagements", "followers_gained", "posts"]),
          w("area", 48, 282, 698, 290, { title: "Reach over the quarter", metric: "reach", split: true }), w("table", 48, 588, 698, 230, { title: "Platform-wise performance" }),
          t("text", 48, 836, 698, 120, "Quarter highlights and plans for the next quarter.", { color: "#5B5675" })]),
        ...followPage("Follower growth over the quarter", 4),
        page("Content mix", [H("Content type mix over the quarter"), w("contentmix", 48, 150, 340, 330, { title: "Content type mix", showTitle: true }), w("contentcmp", 402, 150, 344, 330, { title: "Video vs photo (avg)", showTitle: true })]),
        ...audPage("Audience"),
        page("Content & audience", [H("Content and audience"), w("topposts", 48, 146, 698, 380, { title: "Best posts of the quarter", limit: 3 }), w("growth", 48, 542, 698, 280, { title: "Audience growth" })]),
        page("Market", [H("Sentiment and competitors"), w("sentiment", 48, 146, 340, 300), w("sov", 402, 146, 344, 300, { title: "Share of voice", net: "ig" }), w("competitor", 48, 462, 698, 420, { title: "Instagram followers vs competitors", net: "ig" })]),
        ...xPage("X over the quarter")
      ]
    })
  };
}
const TEMPLATE_LIST = [["monthly", "Monthly Social Media Report", "Cover, executive summary, platforms, top content and listening."],
  ["weekly", "Weekly Performance Report", "Week at a glance and the week's top content."],
  ["campaign", "Campaign Performance Report", "Results for one campaign hashtag across platforms."],
  ["competitor", "Competitor Analysis Report", "Followers vs competitors and share of voice."],
  ["sentiment", "Brand Sentiment Report", "Sentiment split, trend, and the most positive and negative mentions."],
  ["listening", "Social Listening Report", "Mentions, reach, hashtags, countries and top conversations."],
  ["listenfull", "Listening Report (detailed)", "Every section of Reports › Listening report: mentions, sentiment, audience, reach, topics, top mentions, influencers, sources and most active."],
  ["quarterly", "Quarterly Marketing Report", "Quarter summary, content, audience, sentiment and competitors."]];
function applyBuiltin(doc, key) {
  ST = ST || { doc, page: 0, sel: [] };
  const prev = ST.doc; ST.doc = doc; ST.page = 0;
  const paid = key.startsWith("paid_");
  const tpl = (paid ? paidTemplates(doc) : T(doc))[key]();
  ST.doc = prev;
  if (paid) doc.type = "paid";
  if (isLand(doc)) tpl.pages = landscapeFlow(doc, tpl.pages);
  doc.pages = tpl.pages; doc.period = tpl.period; doc.name = doc.name && doc.name !== "Untitled report" ? doc.name : (paid ? PAID_TEMPLATE_LIST : TEMPLATE_LIST).find(x => x[0] === key)[1];
  return doc;
}
/* ----- landscape: templates are drawn for A4 portrait; re-flow them onto landscape pages ----- */
const isLand = doc => (doc.page && doc.page.orientation) === "landscape";
function landscapeCover(pg, W, H) {
  pg.elements.forEach(e => {
    if (e.type === "container" && e.w >= 790 && e.h >= 1100) { e.x = 0; e.y = 0; e.w = W; e.h = H; return; }      // page background
    if (e.type === "container" && e.w >= 790 && e.h >= 500) { e.x = 0; e.y = 0; e.w = Math.round(W * .62); e.h = H; return; }   // accent panel
    if (e.x >= 520 && e.y >= 360) { e.x += Math.round(W * .62) - 170 - 540; e.y += Math.round(H / 2) - 170 - 380; return; }   // circle with the logo
    if (e.y >= 900) e.y = H - (1123 - e.y);                                              // "Prepared on" line
  });
  return pg;
}
function landscapeFlow(doc, pages) {
  const [W, H] = pageDims(doc, null), L = 48, f = (W - 2 * L) / 698;
  const bottom = H - ((doc.footer && doc.footer.enabled !== false) ? (doc.footer.height || 36) : 0) - 16;
  const out = [];
  pages.forEach(pg => {
    if (pg.header === "hide" && /cover/i.test(pg.name)) { out.push(landscapeCover(pg, W, H)); return; }
    const els = pg.elements.slice().sort((a, b) => a.y - b.y || a.x - b.x);
    const head = els[0] && els[0].type === "text" && els[0].y < 140 && els[0].w >= 600 ? els.shift() : null;
    const wide = e => { e.x = Math.round(L + (e.x - L) * f); e.w = Math.round(e.w * f); };
    if (head) wide(head);
    const rows = [];
    els.forEach(e => { const r = rows[rows.length - 1]; if (r && e.y < r.bot - 4) { r.els.push(e); r.bot = Math.max(r.bot, e.y + e.h); } else rows.push({ top: e.y, bot: e.y + e.h, els: [e] }); });
    const top0 = head ? head.y + head.h + 10 : 92;
    /* charts may get shorter (to 65%) so a page still fits on one landscape page; text, KPI cards and post lists keep their size */
    const fixedK = e => e.type !== "widget" || ["kpi", "paidkpi", "paidsummary", "postlist", "table", "paidtable", "paidresults", "topposts", "paidtopads", "paidpreview", "topmentions", "paidviews", "xstats", "pagecard", "followcmp", "followtbl", "audience"].includes(e.props.kind);
    rows.forEach((r, i) => r.gap = i ? Math.max(12, Math.min(24, r.top - rows[i - 1].bot)) : 0);
    const gaps = rows.reduce((a, r) => a + r.gap, 0);
    const fixedH = rows.filter(r => r.els.some(fixedK)).reduce((a, r) => a + r.bot - r.top, 0);
    const flexH = rows.filter(r => !r.els.some(fixedK)).reduce((a, r) => a + r.bot - r.top, 0);
    const avail = bottom - (rows.length ? Math.max(top0, rows[0].top) : top0);
    const kFit = flexH && fixedH + flexH + gaps > avail ? (avail - fixedH - gaps) / flexH : 1;
    if (kFit >= .65 && kFit < 1) rows.forEach(r => { if (r.els.some(fixedK)) return; const t = r.top; r.els.forEach(e => { e.y = Math.round(t + (e.y - t) * kFit); e.h = Math.round(e.h * kFit); }); r.bot = t + (r.bot - t) * kFit; });
    let cur = Object.assign(clone(pg), { elements: head ? [head] : [] }), y = rows.length ? Math.max(top0, rows[0].top) : top0, n = 1;
    out.push(cur);
    rows.forEach((r, i) => {
      const gap = r.gap;
      let h = r.bot - r.top;
      if (y + gap + h > bottom && cur.elements.length > (head ? 1 : 0)) {     // start a continuation page with the same heading
        n++; cur = Object.assign(clone(pg), { id: uid("p"), name: pg.name + " (" + n + ")", elements: [] });
        if (head) { const hh = clone(head); hh.id = uid(); cur.elements.push(hh); }
        out.push(cur); y = top0;
      } else y += gap;
      const room = bottom - y, k = h > room ? room / h : 1;                    // a row taller than a page is shrunk to fit
      r.els.forEach(e => {
        wide(e); e.y = Math.round(y + (e.y - r.top) * k); e.h = Math.round(e.h * k);
        if (e.type === "widget" && e.props.kind === "postlist") { e.y = y; e.h = Math.round(room); e.props.cfg.cols = 5; e.props.cfg.limit = 10; }
        cur.elements.push(e);
      });
      y += Math.round(h * k);
    });
  });
  return out;
}

/* ===== Paid ads widgets: Meta ad results (read-only Marketing API), shared with the Paid ads page and report decks ===== */
const PAID_WIDGETS = {
  paidkpi: { label: "Paid KPI card", ic: "kpi", w: 200, h: 118, cfg: { pmetric: "spend", label: "" } },
  paidsummary: { label: "Paid summary", ic: "table", w: 698, h: 210, cfg: { pmetrics: ["spend", "reach", "impressions", "link_clicks", "ctr", "cpc", "cpm", "freq"], cols: 4 } },
  paidtrend: { label: "Paid per day", ic: "bar", w: 460, h: 260, cfg: { pmetric: "spend", pchart: "bar" } },
  paidplace: { label: "Ad placements", ic: "donut", w: 340, h: 260, cfg: { pmetric: "impressions", pstyle: "donut" } },
  paidtable: { label: "Campaign table", ic: "table", w: 698, h: 330, cfg: { plevel: "campaign", psort: "spend", pdir: "desc", limit: 10, q: "", objs: [], camps: [], adsets: [], cols: ["results", "cost_per_result", "spend", "reach", "impressions", "engagements", "link_clicks", "ctr", "cpm"], colw: {}, total: true } },
  paidgeo: { label: "Country / region split", ic: "geo", w: 698, h: 360, cfg: { dim: "country", gmetric: "spend", gstyle: "both", plevel: "campaign", limit: 10, q: "", objs: [], camps: [], adsets: [] } },
  paidtopads: { label: "Top ads", ic: "posts", w: 698, h: 330, cfg: { psort: "spend", limit: 3 } },
  paidpreview: { label: "Ad preview", ic: "image", w: 698, h: 560, cfg: { adid: "", psort: "spend", count: 2, offset: 0, showText: true, showStats: true } },
  paidresults: { label: "Results by objective", ic: "table", w: 698, h: 200, cfg: {} },
  paidviews: { label: "Views: organic vs ads", ic: "area", w: 698, h: 380, cfg: { vplat: "instagram" } }
};
Object.assign(WIDGETS, PAID_WIDGETS);
const PAID_GROUP = ["Paid ads", Object.keys(PAID_WIDGETS)];
const PAID_METRICS = PAID_K.map(([k, l]) => [k, l]);
const PAID_DAILY = [["spend", "Amount spent"], ["impressions", "Impressions"], ["reach", "Reach"], ["link_clicks", "Link clicks"]];
const PAID_SORT = ADS_COLS.map(([c, l]) => [c, c === "name" ? "Name" : l]);
const PAID_TCOLS = ADS_COLS.filter(([c]) => c !== "name");
/* rows after a widget's search and filters, sorted (same rules as the Paid ads page) */
function paidRowsOf(D, c, kind) {
  let rows = D.rows || [];
  const q = String(c.q || "").trim().toLowerCase();
  if (q) rows = rows.filter(r => [r.name, r.campaign, r.adset].some(x => String(x || "").toLowerCase().includes(q)));
  if ((c.objs || []).length) { const s = new Set(c.objs); rows = rows.filter(r => s.has(r.objective)); }
  if ((c.camps || []).length) { const s = new Set(c.camps); rows = rows.filter(r => s.has(r.campaign_id || r.id)); }
  if ((c.adsets || []).length && D.level === "ad") { const s = new Set(c.adsets); rows = rows.filter(r => s.has(r.adset_id)); }
  const k = c.psort || "spend", dir = c.pdir === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => { const x = a[k], y = b[k]; if (typeof x === "string" || typeof y === "string") return dir * String(x || "").localeCompare(String(y || "")); return dir * ((x ?? -1) - (y ?? -1)); });
}
const paidFiltered = c => (c.objs || []).length + (c.camps || []).length + (c.adsets || []).length + (String(c.q || "").trim() ? 1 : 0);
const isPaidW = k => !!PAID_WIDGETS[k];
const paidLevel = (k, c) => k === "paidtopads" || k === "paidpreview" ? "ad" : k === "paidtable" || k === "paidgeo" ? (c.plevel || "campaign") : "campaign";
const isPaidDoc = doc => doc && doc.type === "paid";

let PAID_RR = null;
function paidRerender() {
  clearTimeout(PAID_RR);
  PAID_RR = setTimeout(() => {
    if (!ST || current() !== "builder") return;
    if (ST.step === 3 && $q("#rb-prev")) renderPreview($q("#rb-prev"));
    else if ($q("#rb-stage-host")) { renderStage(); renderNavSoon(); const e = selEls()[0]; if (e && e.type === "widget" && isPaidW(e.props.kind) && !$q("#rb-right").contains(document.activeElement)) renderRight(); }
  }, 80);
}
/* data for one widget: { msg } while loading / unavailable, otherwise { b, D, S, P } */
function paidState(doc, c, kind, P) {
  const b = brandOf(doc, c);
  if (!b) return { msg: "Choose a brand for this report" };
  if (!b.meta || !b.meta.can_read_ads) return { msg: `Paid ads aren't connected for ${b.name}. Reconnect Facebook & Instagram with ads access in the brand's Settings.` };
  P = P || rbPeriod(doc, c.period);
  const lv = paidLevel(kind, c), k = paidKey(b.id, P.from, P.to, lv);
  if (ADS.err[k]) return { msg: ADS.err[k] };
  const D = ADS.data[k];
  if (!D) { paidFetch(b, P.from, P.to, lv).then(paidRerender); return { msg: "Loading paid results…", loading: true }; }
  if (D.need_choice) return { msg: `Choose ${b.name}'s ad accounts on Analytics › Paid ads first` };
  if (!paidOK(D)) return { msg: `No ad delivery in ${rangeLabel(P.from, P.to)}` };
  return { b, D, S: paidSum(D), P };
}
function paidPrevSum(doc, c, P) {
  const Q = prevP(doc, P); if (!Q) return null;
  const st = paidState(doc, c, "paidkpi", Q);
  return st.S || null;
}
const GEO_REQ = {};
function paidGeoFetch(b, a, z, lv, dim) {
  const k = [b.id, a, z, lv, dim].join("|");
  if (ADS_GEO.data[k]) return Promise.resolve(ADS_GEO.data[k]);
  return GEO_REQ[k] || (GEO_REQ[k] = smaApi(`/brands/${b.id}/ads/geo?since=${a}&until=${z}&level=${lv}&dim=${dim}`).then(j => { ADS_GEO.data[k] = j; return j; })
    .catch(e => { ADS_GEO.err[k] = e.message; return null; }).finally(() => { delete GEO_REQ[k]; }));
}
async function paidEnsure(doc) {
  const jobs = [];
  doc.pages.forEach(p => p.elements.forEach(e => {
    if (e.type !== "widget" || !isPaidW(e.props.kind)) return;
    const c = e.props.cfg, b = brandOf(doc, c);
    if (!b || !b.meta || !b.meta.can_read_ads) return;
    const P = rbPeriod(doc, c.period);
    jobs.push(paidFetch(b, P.from, P.to, paidLevel(e.props.kind, c)));
    if (e.props.kind === "paidgeo") jobs.push(paidGeoFetch(b, P.from, P.to, paidLevel("paidgeo", c), c.dim || "country"));
    if (e.props.kind === "paidkpi" || e.props.kind === "paidsummary" || e.props.kind === "paidviews") { const Q = prevP(doc, P); if (Q) jobs.push(paidFetch(b, Q.from, Q.to, "campaign")); }
  }));
  await Promise.all(jobs);
}
const paidChgHTML = ch => ch == null ? "" : `<span class="rbw-chg ${ch >= 0 ? "up" : "down"}">${ch >= 0 ? "↑" : "↓"} ${ch >= 0 ? "+" : ""}${(ch * 100).toFixed(1)}%</span>`;
const paidLabel = k => (PAID_K.find(x => x[0] === k) || [k, k])[1];
const paidImg = (b, r) => r.full_name ? thumbUrl(b.id, r.full_name) : r.thumb_name ? thumbUrl(b.id, r.thumb_name) : "";

function paidViewsBody(doc, c, w, h) {
  const b = brandOf(doc, c); if (!b) return `<div class="rbc-empty">Choose a brand for this report</div>`;
  const P = rbPeriod(doc, c.period), Q = prevP(doc, P), plat = c.vplat === "facebook" ? "facebook" : "instagram";
  if (b.meta && b.meta.can_read_ads) {
    const miss = [[P.from, P.to], Q ? [Q.from, Q.to] : null].filter(r => r && !ADS.data[paidKey(b.id, r[0], r[1], "campaign")] && !ADS.err[paidKey(b.id, r[0], r[1], "campaign")]);
    if (miss.length) { Promise.all(miss.map(r => paidFetch(b, r[0], r[1], "campaign"))).then(paidRerender); return `<div class="rbc-empty"><span class="rb-spin" style="width:14px;height:14px;margin-right:6px"></span>Loading…</div>`; }
  }
  const V = viewsSplit(b, { ...P, prevDays: Q ? Q.allDays : [] }, plat);
  if (!V) return `<div class="rbc-empty">No ${plat === "facebook" ? "Facebook" : "Instagram"} views for this period (connect and sync Facebook & Instagram)</div>`;
  if (!V.cur.hasAds) return `<div class="rbc-empty">${plat === "facebook" ? "Meta didn't return an organic / ads split for this Page and no ad account is connected" : "Instagram's split needs the brand's ad accounts: reconnect Facebook & Instagram with ads access and choose them on Paid ads"}</div>`;
  const c0 = V.cur, p0 = V.prev || {}, col = plat === "facebook" ? "#1877F2" : "#D62976";
  const chg = (a, z) => paidChgHTML(vsChg(a, z));
  const card = (l, v, z, sub) => `<div class="rbw-pcard" style="--a:${col}"><i>${l}</i><b>${v == null ? "–" : compact(v)}</b>${chg(v, z)}${sub || ""}</div>`;
  const side = 150, kh = 86, ch = Math.max(80, h - kh - 10);
  return `<div style="display:flex;flex-direction:column;gap:10px;height:100%">
    <div ${gridFit(w, kh, 4, 4, [V.followers, c0.T, c0.reach, c0.inter].map(v => v == null ? "–" : compact(v)))}height:${kh}px">${card((plat === "facebook" ? "Facebook" : "Instagram") + " followers", V.followers, null)}${card("Views", c0.T, p0.T)}${card("Reach", c0.reach, p0.reach)}${card("Content interactions", c0.inter, p0.inter)}</div>
    <div style="display:flex;gap:12px;min-height:0;flex:1">
      <div style="flex:1;min-width:0">${svgLine({ w: w - side - 12, h: ch, labels: V.days.map(x => fmtD(x)), series: [{ name: "Views", values: c0.tot, color: "#3F6E73" }, { name: "From organic", values: c0.org, color: "#7AA7D9" }, { name: "From ads", values: c0.ads, color: "#B9D3EC" }] })}</div>
      <div style="width:${side}px;flex:none;display:flex;flex-direction:column;justify-content:center;gap:10px;font-size:11px">
        <b style="font-size:12.5px">Views breakdown</b>${[["Total", c0.T, p0.T], ["From organic", c0.O, p0.O], ["From ads", c0.A, p0.A]].map(([l, v, z]) => `<div><div style="color:#6b6585;font-weight:700">${l}</div><div style="font-size:17px;font-weight:800">${v == null ? "–" : fmtInt(Math.round(v))}</div>${chg(v, z)}</div>`).join("")}
        ${V.est ? `<div class="rbw-sub" style="white-space:normal">${plat === "instagram" ? "From ads = Instagram ad impressions of the brand's ad accounts; organic = the rest." : "From ads = Facebook ad impressions of the brand's ad accounts."}</div>` : ""}</div></div></div>`;
}
function paidBody(el, doc, c, w, h) {
  const k = el.props.kind;
  if (k === "paidviews") return paidViewsBody(doc, c, w, h);
  const st = paidState(doc, c, k);
  if (!st.S) return `<div class="rbc-empty">${st.loading ? `<span class="rb-spin" style="width:14px;height:14px;margin-right:6px"></span>` : ""}${esc(st.msg)}</div>`;
  const { S, D, b, P } = st;
  if (k === "paidkpi") {
    const m = c.pmetric || "spend", Sp = paidPrevSum(doc, c, P), ch = paidChg(S, Sp, m);
    const fit = kpiFit(w, h, paidFmt(S, m, true));
    return `<div class="rbw-kpi fit" ${fit.box}><div class="rbw-kl">${esc(c.label || paidLabel(m))}</div><div class="rbw-kv" style="${fit.kv}color:${doc.theme.ink}">${paidFmt(S, m, true)}</div>${paidChgHTML(ch)}${Sp && Sp[m] != null ? `<div class="rbw-kp">vs ${paidFmt(Sp, m, true)} previous ${doc.compare === "year" ? "year" : "period"}</div>` : ""}</div>`;
  }
  if (k === "paidsummary") {
    const ms = (c.pmetrics || []).filter(m => PAID_K.some(x => x[0] === m)), Sp = paidPrevSum(doc, c, P);
    if (!ms.length) return `<div class="rbc-empty">Tick at least one metric</div>`;
    return `<div ${gridFit(w, h, ms.length, clamp(+c.cols || 4, 1, 6), ms.map(m => paidFmt(S, m, true)))}">${ms.map(m => { const d = PAID_K.find(x => x[0] === m); return `<div class="rbw-pcard" style="--a:#${d[2]}"><i>${esc(d[1])}</i><b>${paidFmt(S, m, true)}</b>${paidChgHTML(paidChg(S, Sp, m))}</div>`; }).join("")}</div>`;
  }
  if (k === "paidtrend") {
    const m = PAID_DAILY.some(x => x[0] === c.pmetric) ? c.pmetric : "spend";
    if (m === "spend" && !S.one) return `<div class="rbc-empty">The ad accounts use different currencies (${esc(S.curs.join(", "))})</div>`;
    const days = S.days.filter(x => x <= iso(new Date()));
    const vals = S.daily[m].slice(0, days.length).map(v => Math.round(v * 100) / 100);
    const ser = [{ name: paidLabel(m) || m, values: vals, color: doc.theme.accent }];
    return (c.pchart === "line" ? svgLine : svgBars)({ w, h, labels: days.map(x => fmtD(x)), series: ser, area: c.pchart === "line" });
  }
  if (k === "paidplace") {
    const m = ["spend", "impressions", "reach", "link_clicks"].includes(c.pmetric) ? c.pmetric : "impressions";
    if (m === "spend" && !S.one) return `<div class="rbc-empty">The ad accounts use different currencies</div>`;
    const items = S.plats.filter(([, v]) => v[m] > 0).map(([p, v], i) => ({ name: ADS_PLAT[p] || p, value: Math.round(v[m] * 100) / 100, color: PALETTE[i % PALETTE.length] }));
    if (!items.length) return emptyChart(w, h);
    if (c.pstyle === "bars") return svgBars({ w, h, labels: items.map(x => x.name), series: [{ name: paidLabel(m), values: items.map(x => x.value), colors: items.map(x => x.color), color: doc.theme.accent }], horizontal: true, values: true, legend: false });
    return svgPie({ w, h, items, donut: c.pstyle !== "pie", center: m === "spend" ? adsMoney(S.spend, S.cur, true) : compact(items.reduce((a, x) => a + x.value, 0)), sub: paidLabel(m), legend: true });
  }
  if (k === "paidresults") {
    const G = {};
    (D.rows || []).forEach(r => { if (r.results == null || !r.result_type) return; const g = G[r.result_type] = G[r.result_type] || { n: 0, res: 0, spend: 0, cur: r.currency, mixed: false };
      g.n++; g.res += r.results; g.spend += r.spend || 0; if (g.cur !== r.currency) g.mixed = true; });
    const rs = Object.entries(G).sort((x, y) => y[1].spend - x[1].spend);
    if (!rs.length) return `<div class="rbc-empty">No results reported for these campaigns' objectives</div>`;
    return `<table class="rbw-tbl rbw-ptbl"><thead><tr><th>Result</th><th>Campaigns</th><th>Results</th><th>Spent</th><th>Cost per result</th></tr></thead><tbody>${rs.map(([t, g]) => `<tr><td class="t">${esc(t)}</td><td>${g.n}</td><td>${fmtInt(Math.round(g.res))}</td><td>${g.mixed ? "–" : adsMoney(g.spend, g.cur)}</td><td>${g.mixed || !g.res ? "–" : adsMoney(g.spend / g.res, g.cur)}</td></tr>`).join("")}</tbody></table>`;
  }
  if (k === "paidpreview") {
    const all = paidRowsOf(D, c, k);
    const ads = c.adid ? all.filter(r => r.id === c.adid) : all.slice(Math.max(0, +c.offset || 0), Math.max(0, +c.offset || 0) + clamp(+c.count || 1, 1, 4));
    if (!ads.length) return `<div class="rbc-empty">${c.adid ? "That ad had no delivery in this period" : "No ads with delivery in this period"}</div>`;
    return `<div class="rbw-adprev" style="--n:${ads.length}">${ads.map(r => { const im = paidImg(b, r); return `<div class="rbw-adp">
      <div class="rbw-adimg">${im ? `<img src="${esc(im)}" alt="${esc(r.name || "")}" crossorigin="anonymous">` : `<span>No preview available</span>`}${r.format === "video" ? `<i class="rbw-adplay">▶</i>` : ""}</div>
      ${c.showText !== false ? `<div class="rbw-adtx"><b>${esc(r.title || r.name || "")}</b>${r.body ? `<p>${esc(r.body)}</p>` : ""}</div>` : ""}
      ${c.showStats !== false ? `<div class="rbw-ps"><span><b>${adsMoney(r.spend, r.currency, true)}</b> spent</span><span><b>${compact(r.reach || 0)}</b> reach</span><span><b>${r.ctr == null ? "–" : r.ctr.toFixed(2) + "%"}</b> CTR</span>${r.result_type && r.result_type !== "Reach" ? `<span><b>${r.results == null ? "–" : compact(r.results)}</b> ${esc(r.result_type.toLowerCase())}</span>` : ""}</div>` : ""}</div>`; }).join("")}</div>`;
  }
  if (k === "paidgeo") return paidGeoBody(doc, c, b, D, P, w, h, el);
  const allRows = paidRowsOf(D, c, k), rows = allRows.slice(0, clamp(+c.limit || 10, 1, 60));
  if (!rows.length) return `<div class="rbc-empty">No ${k === "paidtopads" ? "ads" : { campaign: "campaigns", adset: "ad sets", ad: "ads" }[D.level]} ${paidFiltered(c) ? "match this widget's filters" : "with delivery in this period"}</div>`;
  const multi = S.A.length > 1, acct = r => multi ? `<div class="rbw-sub">${esc((S.A.find(a => a.id === r.account) || {}).name || "")}</div>` : "";
  if (k === "paidtable") {
    const lvN = { campaign: "Campaign", adset: "Ad set", ad: "Ad" }[D.level];
    const cols = [["name", lvN, ""], ...PAID_TCOLS.filter(([cc]) => (c.cols || WIDGETS.paidtable.cfg.cols).includes(cc)).map(([cc, l, cl]) => [cc, l, cl])];
    const W = c.colw || {}, t = adsTotal(allRows);
    const cell = (r, cc, tot) => { const v = r[cc]; switch (cc) {
      case "name": return tot ? `<b>Total</b> · ${allRows.length} ${lvN.toLowerCase()}${allRows.length === 1 ? "" : "s"}${allRows.length > rows.length ? ` <span class="rbw-sub" style="display:inline">(${rows.length} shown)</span>` : ""}`
        : `${esc(r.name || "")}${D.level !== "campaign" && r.campaign && (c.camps || []).length !== 1 ? `<div class="rbw-sub">${esc(r.campaign)}${D.level === "ad" && r.adset ? " › " + esc(r.adset) : ""}</div>` : D.level === "ad" && r.adset ? `<div class="rbw-sub">${esc(r.adset)}</div>` : ""}${multi && !tot ? acct(r) : ""}`;
      case "objective": return tot ? "" : esc(v || "–");
      case "results": return v == null ? (tot && r.result_type ? `<span class="rbw-sub">${esc(r.result_type)}</span>` : "–") : `${fmtInt(Math.round(v))}<div class="rbw-sub">${esc(r.result_type || "")}</div>`;
      case "cost_per_result": case "spend": case "cpc": case "cpm": return adsMoney(v, r.currency);
      case "frequency": return v == null ? "–" : (+v).toFixed(2); case "ctr": return v == null ? "–" : (+v).toFixed(2) + "%";
      default: return v == null ? "–" : compact(v); } };
    const hasW = Object.keys(W).length;
    return `<table class="rbw-tbl rbw-ptbl" ${hasW ? `style="table-layout:fixed"` : ""}>${hasW ? `<colgroup>${cols.map(([cc]) => `<col style="${W[cc] ? `width:${W[cc]}px` : ""}">`).join("")}</colgroup>` : ""}
      <thead><tr>${cols.map(([cc, l]) => `<th data-pcol="${cc}">${esc(l)}${c.psort === cc ? (c.pdir === "asc" ? " ↑" : " ↓") : ""}<span class="rbw-grip" data-pgrip="${cc}"></span></th>`).join("")}</tr></thead>
      <tbody>${rows.map(r => `<tr>${cols.map(([cc]) => `<td class="${cc === "name" ? "t" : ""}">${cell(r, cc)}</td>`).join("")}</tr>`).join("")}</tbody>
      ${c.total !== false ? `<tfoot><tr>${cols.map(([cc]) => `<td class="${cc === "name" ? "t" : ""}">${cell(t, cc, true)}</td>`).join("")}</tr></tfoot>` : ""}</table>`;
  }
  /* top ads */
  const n = rows.length, wide = w / n > 150 && n <= 4;
  return `<div class="rbw-posts ${wide ? "cols" : "rows"}" style="--n:${n}">${rows.map(r => { const im = paidImg(b, r); return `<div class="rbw-post">${im ? `<img src="${esc(im)}" alt="" crossorigin="anonymous" style="object-fit:contain;background:#F4F2FB">` : `<div class="rbw-noimg">AD</div>`}
    <div class="rbw-pb"><div class="rbw-pm"><span class="rbw-chip" style="background:${doc.theme.accent}">AD</span>${esc(r.objective || "")}</div>
    <div class="rbw-pt"><b>${esc((r.name || "").slice(0, 90))}</b>${r.campaign ? ` · ${esc(r.campaign.slice(0, 80))}` : ""}</div>
    <div class="rbw-ps"><span><b>${adsMoney(r.spend, r.currency, true)}</b> spent</span><span><b>${compact(r.reach || 0)}</b> reach</span>${r.result_type && r.result_type !== "Reach" ? `<span><b>${r.results == null ? "–" : compact(r.results)}</b> ${esc(r.result_type.toLowerCase())}</span>` : ""}</div></div></div>`; }).join("")}</div>`;
}
function paidGeoBody(doc, c, b, D, P, w, h, el) {
  const dim = c.dim || "country", lv = D.level, k = [b.id, P.from, P.to, lv, dim].join("|");
  if (ADS_GEO.err[k]) return `<div class="rbc-empty">${esc(ADS_GEO.err[k])}</div>`;
  const G = ADS_GEO.data[k];
  if (!G) { paidGeoFetch(b, P.from, P.to, lv, dim).then(paidRerender); return `<div class="rbc-empty"><span class="rb-spin" style="width:14px;height:14px;margin-right:6px"></span>Loading the ${dim} split…</div>`; }
  const rows = paidRowsOf(D, c, "paidgeo"), ag = adsGeoAgg(G, rows.map(r => r.id)), curs = [...new Set(rows.map(r => r.currency))], cur = curs.length === 1 ? curs[0] : "";
  const types = new Set(); ag.forEach(o => o.types.forEach(t => types.add(t)));
  const m = c.gmetric || "spend", resOK = types.size === 1;
  if (m === "results" && !resOK) return `<div class="rbc-empty">${types.size ? "These rows mix result types: filter the widget to one objective" : "No results for this selection"}</div>`;
  if (m === "spend" && !cur) return `<div class="rbc-empty">The selected rows use different currencies</div>`;
  const val = o => m === "results" ? o.results : o[m];
  const list = ag.filter(o => val(o) > 0).sort((x, y) => val(y) - val(x)), top = list.slice(0, clamp(+c.limit || 10, 1, 40)), tot = list.reduce((a, o) => a + val(o), 0) || 1;
  if (!list.length) return `<div class="rbc-empty">No ${dim} data for this selection</div>`;
  const name = o => dim === "country" ? countryName(o.key) : o.key, mLabel = m === "results" ? [...types][0] : (ADS_GEO_M.find(x => x[0] === m) || [m, m])[1];
  const style = c.gstyle || "both";
  const table = `<table class="rbw-tbl rbw-ptbl"><thead><tr><th>${dim === "country" ? "Country" : "Region"}</th><th>${esc(mLabel)}</th><th>Share</th>${m !== "spend" && cur ? "<th>Spent</th>" : ""}${m !== "impressions" ? "<th>Impr.</th>" : ""}${m !== "link_clicks" ? "<th>Link clicks</th>" : ""}</tr></thead>
    <tbody>${top.map(o => `<tr><td class="t">${esc(name(o))}</td><td>${m === "spend" ? adsMoney(o.spend, cur, true) : compact(Math.round(val(o)))}</td><td>${(val(o) / tot * 100).toFixed(1)}%</td>${m !== "spend" && cur ? `<td>${adsMoney(o.spend, cur, true)}</td>` : ""}${m !== "impressions" ? `<td>${compact(o.impressions)}</td>` : ""}${m !== "link_clicks" ? `<td>${compact(o.link_clicks)}</td>` : ""}</tr>`).join("")}</tbody></table>`;
  const bh = style === "both" ? Math.max(90, Math.min(h * .5, 24 * top.length + 30)) : h;
  const chart = svgBars({ w, h: bh, labels: top.map(name), series: [{ name: mLabel, values: top.map(o => Math.round(val(o) * 100) / 100), color: doc.theme.accent }], horizontal: true, values: true, legend: false });
  return style === "table" ? table : style === "bars" ? chart : chart + `<div style="margin-top:8px">${table}</div>`;
}
function paidFields(k) {
  const per = ["period"], brand = ["brand"];
  return ({
    paidkpi: [...brand, "pmetric", ...per, "label"], paidsummary: [...brand, "pmetrics", "pcols", ...per],
    paidtrend: [...brand, "pdaily", "pchart", ...per], paidplace: [...brand, "pplace", "pstyle", ...per],
    paidtable: [...brand, "plevel", "pq", "pobjs", "pcamps", "padsets", "psort", "pdir", "limit", "ptcols", "ptotal", "pcolw0", ...per], paidtopads: [...brand, "pq", "pobjs", "pcamps", "psort", "pdir", "limit", ...per], paidresults: [...brand, ...per],
    paidpreview: [...brand, "padid", "pq", "pobjs", "pcamps", "psort", "pdir", "pcount", "poffset", "ptext", "pstats", ...per],
    paidviews: [...brand, "vplat", ...per],
    paidgeo: [...brand, "pdim", "pgm", "pgstyle", "plevel", "pq", "pobjs", "pcamps", "padsets", "limit", ...per]
  })[k] || brand;
}
function paidFieldHTML(c, ck, k) {
  const st = k && isPaidW(k) ? paidState(ST.doc, c, k) : {}, D = st.D;
  const chk = (act, list, sel, empty) => `<div class="rb-chks" style="max-height:170px;overflow:auto">${list.length ? list.map(([v, l]) => `<label class="rb-chk" title="${esc(l)}"><input type="checkbox" data-act="${act}" value="${esc(v)}" ${(sel || []).includes(v) ? "checked" : ""}> ${esc(l)}</label>`).join("") : `<span class="rb-note">${empty}</span>`}</div>`;
  const camps = D ? adsCampList(D) : [], adsets = D && D.level === "ad" ? [...new Map(D.rows.filter(r => r.adset_id && (!(c.camps || []).length || c.camps.includes(r.campaign_id))).map(r => [r.adset_id, r.adset || r.adset_id]))] : [];
  const objs = D ? [...new Set(D.rows.map(r => r.objective).filter(Boolean))].sort().map(o => [o, o]) : [];
  const none = D ? "None in this period" : esc(st.msg || "Loading…");
  return {
    pq: F("Search", inTxt(ck("q"), c.q, "Name contains…"), "Only rows whose name (or campaign / ad set name) contains this."),
    pobjs: `<div class="rb-f"><span>Objectives${(c.objs || []).length ? ` (${c.objs.length})` : ""}</span>${chk("pobj", objs, c.objs, none)}</div>`,
    pcamps: `<div class="rb-f"><span>Campaigns${(c.camps || []).length ? ` (${c.camps.length})` : ""}</span>${chk("pcamp", camps, c.camps, none)}<em>Nothing ticked = all. ${k === "paidtable" ? "With Rows set to Ad sets or Ads this shows the ad sets / ads of the ticked campaigns." : ""}</em></div>`,
    padsets: (c.plevel || "campaign") === "ad" ? `<div class="rb-f"><span>Ad sets${(c.adsets || []).length ? ` (${c.adsets.length})` : ""}</span>${chk("padset", adsets, c.adsets, none)}</div>` : "",
    pdir: F("Order", inSel(ck("pdir"), [["desc", "Highest first (Z–A)"], ["asc", "Lowest first (A–Z)"]], c.pdir || "desc")),
    ptcols: `<div class="rb-f"><span>Columns</span>${chk("pcol", PAID_TCOLS.map(([v, l]) => [v, l]), c.cols || WIDGETS.paidtable.cfg.cols, "")}</div>`,
    ptotal: inChk(ck("total"), c.total !== false, "Total row (adds up the filtered rows)"),
    pcolw0: `<div class="rb-f"><span>Column widths</span><button type="button" class="btn" data-act="pcolw0" ${Object.keys(c.colw || {}).length ? "" : "disabled"}>Reset widths</button><em>Drag the right edge of a heading on the page to resize a column.</em></div>`,
    vplat: F("Platform", inSel(ck("vplat"), [["instagram", "Instagram"], ["facebook", "Facebook"]], c.vplat), "Facebook uses Meta's own organic / ads split; Instagram's \"from ads\" is the ad impressions on Instagram from the brand's ad accounts."),
    pdim: F("Split by", inSel(ck("dim"), [["country", "Country"], ["region", "Region (state / province)"]], c.dim)),
    pgm: F("Metric", inSel(ck("gmetric"), ADS_GEO_M, c.gmetric)),
    pgstyle: F("Show as", inSel(ck("gstyle"), [["both", "Bars and table"], ["bars", "Bars"], ["table", "Table"]], c.gstyle)),
    pmetric: F("Metric", inSel(ck("pmetric"), PAID_METRICS, c.pmetric)),
    pdaily: F("Metric", inSel(ck("pmetric"), PAID_DAILY, c.pmetric)),
    pplace: F("Split by", inSel(ck("pmetric"), [["impressions", "Impressions"], ["reach", "Reach"], ["spend", "Amount spent"], ["link_clicks", "Link clicks"]], c.pmetric)),
    pmetrics: `<div class="rb-f"><span>Metrics</span><div class="rb-chks">${PAID_METRICS.map(([m, l]) => `<label class="rb-chk"><input type="checkbox" data-act="pmetric" value="${m}" ${(c.pmetrics || []).includes(m) ? "checked" : ""}> ${esc(l)}</label>`).join("")}</div></div>`,
    pcols: F("Cards per row", inSel(ck("cols"), [[2, "2"], [3, "3"], [4, "4"], [5, "5"], [6, "6"]], c.cols)),
    pchart: F("Chart", inSel(ck("pchart"), [["bar", "Bars"], ["line", "Line"]], c.pchart)),
    pstyle: F("Show as", inSel(ck("pstyle"), [["donut", "Donut"], ["pie", "Pie"], ["bars", "Bars"]], c.pstyle)),
    plevel: F("Rows", inSel(ck("plevel"), [["campaign", "Campaigns"], ["adset", "Ad sets"], ["ad", "Ads"]], c.plevel)),
    psort: c.adid ? "" : F("Rank by", inSel(ck("psort"), PAID_SORT, c.psort)),
    padid: (() => { const st = paidState(ST.doc, c, "paidpreview"); const ads = st.D ? [...st.D.rows].sort((x, y) => (y.spend || 0) - (x.spend || 0)) : [];
      return F("Ad", inSel(ck("adid"), [["", "Top ads (ranked)"], ...ads.map(r => [r.id, (r.name || r.id).slice(0, 60) + " · " + adsMoney(r.spend, r.currency, true)])], c.adid), st.D ? "Pick one ad, or show the top ones." : esc(st.msg || "")); })(),
    pcount: c.adid ? "" : F("How many", inSel(ck("count"), [[1, "1"], [2, "2"], [3, "3"], [4, "4"]], c.count)),
    poffset: c.adid ? "" : F("Start from rank", inNum(ck("offset"), (+c.offset || 0) + 0, { min: 0, max: 200 }), "0 = the top ad."),
    ptext: inChk(ck("showText"), c.showText !== false, "Show headline and ad text"),
    pstats: inChk(ck("showStats"), c.showStats !== false, "Show results")
  };
}

/* ----- paid ads report templates ----- */
function paidTemplates(doc) {
  const A = doc.theme.accent;
  const w = (kind, x, y, ww, hh, cfg, extra) => { const e = makeEl(kind, doc, [x, y]); e.w = ww; e.h = hh; Object.assign(e.props.cfg, cfg || {}); if (extra) Object.assign(e, extra); return e; };
  const t = (kind, x, y, ww, hh, html, p) => { const e = makeEl(kind, doc, [x, y]); e.w = ww; e.h = hh; e.props.html = html; Object.assign(e.props, p || {}); return e; };
  const box = (x, y, ww, hh, st) => { const e = makeEl("container", doc, [x, y]); e.w = ww; e.h = hh; Object.assign(e.style, st || {}); return e; };
  const img = (x, y, ww, hh, src, p) => { const e = makeEl("image", doc, [x, y]); e.w = ww; e.h = hh; e.props.src = src; Object.assign(e.props, p || {}); e.style.radius = 0; return e; };
  const page = (name, els, opt) => Object.assign(newPage(name), { elements: els }, opt || {});
  const b = SMA.brands.find(x => x.id === doc.brand), logo = b && b.logo ? logoUrl(b) : "";
  const cover = (title, sub) => page("Cover", [
    box(0, 0, 794, 1123, { bg: "#17123A", radius: 0, borderW: 0 }), box(0, 0, 794, 560, { bg: A, radius: 0, borderW: 0 }),
    box(540, 380, 340, 340, { bg: "#FFFFFF", radius: 999, borderW: 0 }),
    ...(logo ? [img(578, 470, 200, 160, logo, { fit: "contain" })] : [t("heading", 566, 500, 212, 100, "{{brand_name}}", { color: "#17123A", align: "center", size: 24, valign: "middle", lh: 1.15 })]),
    t("text", 64, 150, 480, 30, "{{agency_name}} · {{client_name}}", { color: "#E9E3FF", size: 15, weight: 600 }),
    t("heading", 64, 196, 460, 170, title, { color: "#FFFFFF", size: 38, lh: 1.12 }),
    t("subheading", 64, 380, 460, 36, sub || "{{reporting_period}}", { color: "#FFFFFF", size: 22, weight: 500 }),
    t("text", 64, 1020, 500, 28, "Prepared on {{generated_date}}", { color: "#A9A3C9", size: 13 })
  ], { header: "hide", footer: "hide", bg: "#17123A" });
  const H = (txt, y) => t("heading", 48, y || 92, 698, 44, txt, { size: 26 });
  const kpis = (y, list) => list.map((m, i) => w("paidkpi", 48 + i * 178, y, 164, 118, { pmetric: m }));
  return {
    paid_monthly: () => ({
      period: { preset: "last_month" }, pages: [
        cover("Paid Media Report"),
        page("Summary", [H("Paid performance summary"),
          t("text", 48, 142, 698, 60, "{{brand_name}}'s Facebook and Instagram advertising for {{reporting_period}}. Add the highlights here: what the budget achieved and what changed from the previous period.", { color: "#5B5675" }),
          w("paidsummary", 48, 214, 698, 210, { showTitle: false }),
          w("paidtrend", 48, 440, 430, 280, { title: "Amount spent per day", showTitle: true }), w("paidplace", 492, 440, 254, 280, { title: "Where the ads ran", showTitle: true, pstyle: "bars" }),
          w("paidresults", 48, 736, 698, 200, { title: "Results by objective", showTitle: true })]),
        page("Organic vs ads views", [H("Views: organic vs ads"), w("paidviews", 48, 146, 698, 400, { title: "Instagram", showTitle: true, vplat: "instagram" }),
          w("paidviews", 48, 566, 698, 400, { title: "Facebook", showTitle: true, vplat: "facebook" })]),
        page("Campaigns", [H("Campaign performance"), w("paidtable", 48, 146, 698, 420, { title: "Campaigns", showTitle: true, limit: 12 }),
          w("paidtable", 48, 584, 698, 420, { title: "Ad sets", showTitle: true, plevel: "adset", limit: 12 })]),
        page("Ad previews", [H("Ad previews"), w("paidpreview", 48, 146, 698, 880, { showTitle: false, count: 2 })]),
        page("Creatives", [H("Top ads"), w("paidtopads", 48, 146, 698, 400, { title: "Highest spend", showTitle: true, limit: 3 }),
          w("paidtopads", 48, 566, 698, 400, { title: "Most link clicks", showTitle: true, limit: 3, psort: "link_clicks" }),
          t("text", 48, 990, 698, 60, "Creative learnings and next month's plan.", { color: "#5B5675" })])
      ]
    }),
    paid_campaign: () => ({
      period: { preset: "last_30" }, pages: [
        cover("Campaign Performance", "Paid campaigns · {{reporting_period}}"),
        page("Results", [H("Campaign results · {{reporting_period}}"), ...kpis(146, ["spend", "reach", "link_clicks", "cpm"]),
          w("paidtable", 48, 282, 698, 380, { title: "Campaigns", showTitle: true, limit: 10 }),
          w("paidtrend", 48, 680, 698, 260, { title: "Link clicks per day", showTitle: true, pmetric: "link_clicks", pchart: "line" })]),
        page("Ads", [H("Ads"), w("paidtable", 48, 146, 698, 480, { title: "All ads", showTitle: true, plevel: "ad", limit: 15 }), w("paidtopads", 48, 646, 698, 380, { title: "Top ads", showTitle: true, limit: 3 })])
      ]
    }),
    paid_onepage: () => ({
      period: { preset: "last_7" }, pages: [
        page("Paid snapshot", [H("Paid ads snapshot · {{reporting_period}}"), ...kpis(146, ["spend", "reach", "ctr", "cpc"]),
          w("paidtrend", 48, 282, 430, 260, { title: "Amount spent per day", showTitle: true }), w("paidplace", 492, 282, 254, 260, { title: "Placements", showTitle: true, pstyle: "bars" }),
          w("paidtable", 48, 560, 698, 300, { title: "Campaigns", showTitle: true, limit: 6 }),
          t("text", 48, 880, 698, 100, "Notes for the client.", { color: "#5B5675" })])
      ]
    })
  };
}
const PAID_TEMPLATE_LIST = [["paid_monthly", "Monthly Paid Media Report", "Cover, summary with spend and placements, campaigns, ad sets and top ads."],
  ["paid_campaign", "Paid Campaign Report", "Campaign results, daily link clicks, every ad and the best creatives."],
  ["paid_onepage", "Paid Ads Snapshot", "One page: key numbers, daily spend, placements and campaigns."]];
/* drag a Campaign table heading's right edge on the page to set that column's width (saved in the widget) */
if (!window.__rbPaidGrip) {
  window.__rbPaidGrip = true;
  document.addEventListener("pointerdown", ev => {
    const g = ev.target.closest && ev.target.closest(".rbw-grip");
    if (!g || !g.closest("#rb-stage-host .m-edit") || !ST || !ST.doc) return;
    const host = g.closest("[data-id]"), e = host && curPage().elements.find(x => x.id === host.dataset.id);
    if (!e || e.locked) return;
    ev.preventDefault(); ev.stopPropagation();
    const th = g.parentElement, tbl = th.closest("table"), z = ST.zoom || 1, x0 = ev.clientX, col = g.dataset.pgrip;
    const ths = [...th.parentElement.children], cur = {};
    ths.forEach(t => cur[t.dataset.pcol] = Math.round(t.getBoundingClientRect().width / z));
    tbl.style.tableLayout = "fixed"; ths.forEach(t => t.style.width = cur[t.dataset.pcol] + "px");
    const w0 = cur[col]; let w = w0;
    const move = m => { w = Math.max(36, Math.round(w0 + (m.clientX - x0) / z)); th.style.width = w + "px"; };
    const up = () => { document.removeEventListener("pointermove", move, true); document.removeEventListener("pointerup", up, true);
      e.props.cfg.colw = Object.assign(cur, { [col]: w }); commit("columns"); renderStage(); renderRight(); };
    document.addEventListener("pointermove", move, true); document.addEventListener("pointerup", up, true);
  }, true);
}

/* ===== Editor: rendering of pages, selection, drag/resize/snap, text editing, page navigator ===== */
const $q = (s, r) => (r || document).querySelector(s), $qa = (s, r) => [...(r || document).querySelectorAll(s)];

/* ----- header / footer ----- */
function showHF(doc, pi, kind) {
  const cfg = doc[kind], pg = doc.pages[pi];
  if (!cfg.enabled) return pg[kind] === "show";
  if (pg[kind] === "hide") return false;
  if (pg[kind] === "show") return true;
  return !(pi === 0 && cfg.firstPage === "hide");
}
function headerHTML(doc, pi, vals, pw) {
  const H = doc.header, first = pi === 0 && H.firstPage === "custom" && H.first ? { ...H, ...H.first } : H, pg = doc.pages[pi];
  const b = SMA.brands.find(x => x.id === doc.brand);
  const text = fillFields(esc(pg.headerText || first.text || ""), vals);
  return `<div class="rb-hdr" style="height:${first.height}px;background:${first.bg};color:${first.color}">
    ${first.clientLogo && (H.logo || (b && b.logo)) ? `<img class="rb-hlogo" src="${esc(H.logo || logoUrl(b))}" alt="" style="${H.logoH ? `max-height:${+H.logoH}px;height:${+H.logoH}px` : ""}">` : ""}
    <div class="rb-htxt">${first.title ? `<b>${esc(doc.name)}</b>` : ""}${first.brand && b ? `<span>${esc(b.name)}${doc.client && doc.client !== b.name ? " · " + esc(doc.client) : ""}</span>` : ""}</div>
    ${text ? `<div class="rb-hcustom">${text}</div>` : ""}
    ${first.agencyLogo ? `<img class="rb-hlogo agency" src="${esc(H.logo2 || "stark-logo.png")}" alt="" style="${H.logoH ? `max-height:${+H.logoH}px;height:${+H.logoH}px` : ""}">` : ""}</div>`;
}
function footerHTML(doc, pi, vals) {
  const F = doc.footer;
  const left = [F.agency && doc.agency ? esc(doc.agency) : "", F.website && doc.website ? esc(doc.website) : "", F.copyright && doc.copyright ? esc(doc.copyright) : ""].filter(Boolean).join(" · ");
  const num = F.pageNumber ? `Page ${vals.page_number}${F.total ? " of " + vals.total_pages : ""}` : "";
  const lh = +F.logoH || Math.max(12, Math.round(F.height * .62)), pos = F.logoPos || "left";
  const lg = s => F.logo && pos === s ? `<img class="rb-flogo" src="${esc(F.logo)}" alt="" style="height:${lh}px;max-height:${lh}px">` : "";
  return `<div class="rb-ftr" style="height:${F.height}px;background:${F.bg};color:${F.color}"><span>${lg("left")}${left}</span><span class="c">${lg("center")}${fillFields(esc(F.text || ""), vals)}</span><span class="r">${num}${lg("right")}</span></div>`;
}

/* ----- elements ----- */
function ytId(u) { return (String(u || "").match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/) || [])[1] || ""; }
/* Text boxes are flex columns (for vertical alignment). Chrome can't place the caret or a mouse selection in loose text
   directly inside a flex box, so while editing, runs of loose text and inline tags are wrapped in a <div>. */
const BLOCK_TAGS = /^(P|DIV|UL|OL|H[1-6]|BLOCKQUOTE|TABLE|PRE|HR)$/;
function blockWrap(html) {
  const t = document.createElement("template"); t.innerHTML = html || "";
  const out = document.createElement("div"); let run = null;
  [...t.content.childNodes].forEach(n => {
    if (n.nodeType === 1 && BLOCK_TAGS.test(n.nodeName)) { run = null; out.appendChild(n); return; }
    if (n.nodeType === 3 && !n.nodeValue.trim() && !run) return;   // whitespace between blocks
    if (!run) { run = document.createElement("div"); out.appendChild(run); }
    run.appendChild(n);
  });
  if (!out.childNodes.length) out.innerHTML = "<div><br></div>";
  return out.innerHTML;
}
function elStyle(e, z, mode) {
  const s = e.style;
  const bw = +s.borderW || 0;
  return `left:${e.x}px;top:${e.y}px;width:${e.w}px;height:${e.h}px;z-index:${z};opacity:${e.hidden && mode === "edit" ? .35 : e.opacity ?? 1};` +
    (s.bg ? `background:${s.bg};` : "") + (bw ? `border:${bw}px ${s.borderS || "solid"} ${s.borderC};` : "") + (s.radius ? `border-radius:${s.radius}px;` : "") +
    (s.shadow ? `box-shadow:0 6px 18px rgba(23,19,43,.10),0 1px 3px rgba(23,19,43,.08);` : "") + (s.pad && e.type !== "image" ? `padding:${s.pad}px;` : "") +
    (tfOf(e) ? `transform:${tfOf(e)};` : "");
}
/* the element's transform: rotation, then mirroring (flips keep the box where it is) */
const tfOf = e => [rotOf(e) ? `rotate(${rotOf(e)}deg)` : "", e.flipH || e.flipV ? `scale(${e.flipH ? -1 : 1},${e.flipV ? -1 : 1})` : ""].filter(Boolean).join(" ");
/* rotation in degrees, clockwise, around the element's centre (0 = none) */
const rotOf = e => { const r = ((+e.rot || 0) % 360 + 360) % 360; return Math.round(r * 10) / 10; };
function setRot(els, deg) { els.filter(e => !e.locked).forEach(e => { e.rot = (((Math.round(deg * 10) / 10) % 360) + 360) % 360; }); }
const SHAPES = [["rect", "Rectangle"], ["rounded", "Rounded rectangle"], ["circle", "Circle / ellipse"], ["triangle", "Triangle"], ["rtriangle", "Right triangle"],
  ["diamond", "Diamond"], ["pentagon", "Pentagon"], ["hexagon", "Hexagon"], ["octagon", "Octagon"], ["star", "Star"], ["star4", "4-point star"], ["heart", "Heart"],
  ["arrow_r", "Arrow right"], ["arrow_l", "Arrow left"], ["arrow_u", "Arrow up"], ["arrow_d", "Arrow down"], ["chevron", "Chevron"], ["plus", "Plus"],
  ["parallelogram", "Parallelogram"], ["trapezoid", "Trapezoid"], ["bubble", "Speech bubble"], ["banner", "Ribbon"], ["ring", "Ring"], ["halfcircle", "Half circle"]];
function poly(n, r0 = 50, r1 = null, rot = -90) { const pts = [], k = r1 == null ? n : n * 2;
  for (let i = 0; i < k; i++) { const a = (rot + i * 360 / k) * Math.PI / 180, r = r1 != null && i % 2 ? r1 : r0; pts.push((50 + r * Math.cos(a)).toFixed(2) + "," + (50 + r * Math.sin(a)).toFixed(2)); }
  return `<polygon points="${pts.join(" ")}"/>`; }
function shapeSVG(kind) {
  switch (kind) {
    case "rect": return `<rect x="0" y="0" width="100" height="100"/>`;
    case "rounded": return `<rect x="0" y="0" width="100" height="100" rx="14" ry="14"/>`;
    case "circle": return `<ellipse cx="50" cy="50" rx="50" ry="50"/>`;
    case "triangle": return `<polygon points="50,0 100,100 0,100"/>`;
    case "rtriangle": return `<polygon points="0,0 100,100 0,100"/>`;
    case "diamond": return `<polygon points="50,0 100,50 50,100 0,50"/>`;
    case "pentagon": return poly(5);
    case "hexagon": return poly(6, 50, null, 0);
    case "octagon": return poly(8, 50, null, 22.5);
    case "star": return poly(5, 50, 21);
    case "star4": return poly(4, 50, 16);
    case "heart": return `<path d="M50 96 C20 74 0 56 0 31 C0 14 13 2 28 2 C38 2 46 8 50 17 C54 8 62 2 72 2 C87 2 100 14 100 31 C100 56 80 74 50 96Z"/>`;
    case "arrow_r": return `<polygon points="0,30 62,30 62,5 100,50 62,95 62,70 0,70"/>`;
    case "arrow_l": return `<polygon points="100,30 38,30 38,5 0,50 38,95 38,70 100,70"/>`;
    case "arrow_u": return `<polygon points="30,100 30,38 5,38 50,0 95,38 70,38 70,100"/>`;
    case "arrow_d": return `<polygon points="30,0 30,62 5,62 50,100 95,62 70,62 70,0"/>`;
    case "chevron": return `<polygon points="0,0 72,0 100,50 72,100 0,100 28,50"/>`;
    case "plus": return `<polygon points="35,0 65,0 65,35 100,35 100,65 65,65 65,100 35,100 35,65 0,65 0,35 35,35"/>`;
    case "parallelogram": return `<polygon points="22,0 100,0 78,100 0,100"/>`;
    case "trapezoid": return `<polygon points="20,0 80,0 100,100 0,100"/>`;
    case "bubble": return `<path d="M10 0 H90 Q100 0 100 10 V62 Q100 72 90 72 H42 L22 96 L26 72 H10 Q0 72 0 62 V10 Q0 0 10 0Z"/>`;
    case "banner": return `<polygon points="0,0 100,0 88,50 100,100 0,100 12,50"/>`;
    case "ring": return `<path fill-rule="evenodd" d="M50 0 A50 50 0 1 1 49.99 0Z M50 22 A28 28 0 1 0 50.01 22Z"/>`;
    case "halfcircle": return `<path d="M0 100 A50 100 0 0 1 100 100Z"/>`;
    default: return `<rect x="0" y="0" width="100" height="100"/>`;
  }
}
function shapeInner(e) {
  const p = e.props, sw = +p.strokeW || 0;
  return `<svg class="rb-shape" viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%" style="overflow:visible;display:block"><g fill="${esc(p.fill || "none")}" ${sw ? `stroke="${esc(p.stroke || "#17132B")}" stroke-width="${sw}" vector-effect="non-scaling-stroke" stroke-linejoin="round"` : ""}>${shapeSVG(p.shape)}</g></svg>`;
}
function iconInner(e) {
  const p = e.props, I = SOCIAL_ICONS[p.icon] || SOCIAL_ICONS.facebook, s = Math.max(8, Math.min(e.h, p.label ? e.h : e.w));
  const bg = p.bgShape && p.bgShape !== "none";
  const brand = I.c === "#FFFC00" && !bg ? "#E6C800" : I.c;   // Snapchat yellow is unreadable on white
  const fill = p.mode === "custom" && p.color ? p.color : p.mode === "mono" ? (bg ? (p.fg || "#FFFFFF") : (p.color || "#17132B")) : bg ? (p.fg || "#FFFFFF") : brand;
  const bgc = p.bgColor || (p.mode === "mono" ? "#17132B" : I.c);
  const r = p.bgShape === "circle" ? "50%" : p.bgShape === "rounded" ? "22%" : "0";
  const glyph = `<svg viewBox="0 0 ${I.w} ${I.h}" width="${bg ? 58 : 100}%" height="${bg ? 58 : 100}%" style="display:block" aria-label="${esc(I.l)}"><path fill="${esc(I.c === "#FFFC00" && bg && !p.fg ? "#17132B" : fill)}" d="${I.d}"/></svg>`;
  const box = `<span style="width:${s}px;height:${s}px;flex:none;display:flex;align-items:center;justify-content:center;${bg ? `background:${esc(bgc)};border-radius:${r};` : ""}">${glyph}</span>`;
  return `<div style="display:flex;align-items:center;gap:${Math.round(s * .28)}px;width:100%;height:100%">${box}${p.label ? `<span style="font-size:${+p.labelSize || Math.round(s * .42)}px;font-weight:600;color:${esc(p.labelColor || "#17132B")};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.label)}</span>` : ""}</div>`;
}
function elInner(e, doc, vals, mode) {
  const p = e.props;
  switch (e.type) {
    case "text": {
      const editing = mode === "edit" && ST && ST.editing === e.id;
      const html = editing ? blockWrap(cleanHTML(p.html)) : fillFields(cleanHTML(p.html), vals);
      return `<div class="rb-txt${editing ? " editing" : ""}" ${editing ? 'contenteditable="true" spellcheck="true"' : ""} style="font-family:'${esc(p.font || doc.theme.font)}',sans-serif;font-size:${p.size}px;font-weight:${p.weight};color:${p.color};text-align:${p.align};line-height:${p.lh};letter-spacing:${p.ls || 0}px;justify-content:${p.valign === "middle" ? "center" : p.valign === "bottom" ? "flex-end" : "flex-start"}${p.bg ? ";background:" + p.bg : ""}">${html}</div>`;
    }
    case "image": {
      if (!p.src) return mode === "edit" ? `<div class="rb-ph">${icon("image", 26)}<span>Double-click to add an image</span></div>` : "";
      return `<img class="rb-img" src="${esc(p.src)}" alt="" draggable="false" style="object-fit:${p.fit};object-position:${p.px}% ${p.py}%;transform:scale(${p.zoom || 1});transform-origin:${p.px}% ${p.py}%;border-radius:${e.style.radius || 0}px">`;
    }
    case "video": {
      const yid = ytId(p.url), thumb = p.thumb || (yid ? `https://i.ytimg.com/vi/${yid}/hqdefault.jpg` : "");
      const txtH = p.showText && (p.title || p.desc) ? 54 : 0;
      const media = mode === "view" && p.src ? `<video src="${esc(p.src)}" ${thumb ? `poster="${esc(thumb)}"` : ""} controls style="width:100%;height:100%;object-fit:cover;background:#000"></video>`
        : `${thumb ? `<img src="${esc(thumb)}" alt="" draggable="false" crossorigin="anonymous" referrerpolicy="no-referrer">` : `<div class="rb-vph"></div>`}${p.play ? `<span class="rb-play"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="#fff"/></svg></span>` : ""}`;
      return `<div class="rb-vid"><div class="rb-vm" style="height:calc(100% - ${txtH}px);border-radius:${e.style.radius || 0}px ${e.style.radius || 0}px ${txtH ? 0 : e.style.radius || 0}px ${txtH ? 0 : e.style.radius || 0}px">${media}</div>
        ${txtH ? `<div class="rb-vt"><b>${esc(p.title || "")}</b><span>${esc(p.desc || "")}</span></div>` : ""}</div>`;
    }
    case "divider": return `<div class="rb-div ${p.dir}" style="${p.dir === "v" ? "border-left" : "border-top"}:${p.thick}px ${p.dash} ${p.color}"></div>`;
    case "spacer": return mode === "edit" ? `<div class="rb-spacer">Spacer</div>` : "";
    case "shape": return shapeInner(e);
    case "icon": return iconInner(e);
    case "widget": return `<div class="rb-w" style="font-family:'${esc(doc.theme.font)}',sans-serif">${renderWidget(e, doc)}</div>`;
    default: return "";
  }
}
function elHTML(e, doc, vals, mode, z) {
  if (e.hidden && mode !== "edit") return "";
  if (e.type === "spacer" && mode !== "edit") return "";
  return `<div class="rb-el t-${e.type}${e.locked && mode === "edit" ? " locked" : ""}" data-id="${e.id}"${tfOf(e) ? ` data-rot="${rotOf(e)}"` : ""} ${e.link && mode === "view" ? `data-link="${esc(e.link)}"` : ""} style="${elStyle(e, z, mode)}">${elInner(e, doc, vals, mode)}</div>`;
}
function pageHTML(doc, pi, mode) {
  const pg = doc.pages[pi], [pw, ph] = pageDims(doc, pg), vals = fieldValues(doc, pi, doc.pages.length);
  const bgi = pg.bgImage ? `background-image:url('${esc(pg.bgImage)}');background-size:cover;background-position:center;` : "";
  return `<div class="rb-page m-${mode}" data-pi="${pi}" style="width:${pw}px;height:${ph}px;background-color:${pg.bg || "#fff"};${bgi}font-family:'${esc(doc.theme.font)}',sans-serif;color:${doc.theme.ink}">
    ${showHF(doc, pi, "header") ? headerHTML(doc, pi, vals, pw) : ""}
    ${pg.elements.map((e, i) => elHTML(e, doc, vals, mode, i + 2)).join("")}
    ${showHF(doc, pi, "footer") ? footerHTML(doc, pi, vals) : ""}
    ${mode === "edit" ? `<div class="rb-ov" id="rb-ov"></div>` : ""}</div>`;
}

/* ----- stage ----- */
function overflowEls(doc, pi) { const [, ph] = pageDims(doc, doc.pages[pi]); return doc.pages[pi].elements.filter(e => !e.hidden && e.y + e.h > ph + 1 && e.y > ph * .5); }   // content running past the bottom (bleeds off an edge are allowed)
function renderStage() {
  const host = $q("#rb-stage-host"); if (!host) return;
  const doc = ST.doc, pg = curPage(), [pw, ph] = pageDims(doc, pg), z = ST.zoom;
  const scrollT = host.parentElement.scrollTop, scrollL = host.parentElement.scrollLeft;
  host.style.width = pw * z + "px"; host.style.height = ph * z + "px";
  host.innerHTML = `<div class="rb-scale" style="transform:scale(${z});width:${pw}px;height:${ph}px">${pageHTML(doc, ST.page, "edit")}</div>${ST.grid && ST.showGrid ? "" : ""}`;
  if (ST.showGrid) $q(".rb-page", host).classList.add("gridded"), $q(".rb-page", host).style.setProperty("--g", ST.grid + "px");
  host.parentElement.scrollTop = scrollT; host.parentElement.scrollLeft = scrollL;
  const ov = overflowEls(doc, ST.page);
  const bar = $q("#rb-pagebar");
  if (bar) bar.innerHTML = `<span class="rb-pname" title="Double-click to rename (fields like {{reporting_period}} work)">${esc(pageLabel(doc, ST.page))}</span><span class="hint">Page ${ST.page + 1} of ${doc.pages.length} · ${doc.page.size} ${(pg.orientation || doc.page.orientation)}</span>
    ${ov.length ? `<span class="rb-warn">${ov.length} element${ov.length > 1 ? "s" : ""} run past the bottom of the page <button type="button" class="rb-mini" data-act="overflow">Move to a new page</button></span>` : ""}`;
  if (ST.editing) {
    const t = $q(`.rb-el[data-id="${ST.editing}"] .rb-txt`, host);
    if (t && document.activeElement !== t) { t.focus(); const r = document.createRange(); r.selectNodeContents(t); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  }
  fitLr(host);
  drawOverlay();
}
function selBox(els) {
  const x = Math.min(...els.map(e => e.x)), y = Math.min(...els.map(e => e.y));
  return { x, y, w: Math.max(...els.map(e => e.x + e.w)) - x, h: Math.max(...els.map(e => e.y + e.h)) - y };
}
function drawOverlay(guides) {
  const ov = $q("#rb-ov"); if (!ov) return;
  const els = selEls(), z = ST.zoom, hs = 9 / z;
  let h = "";
  if (els.length) {
    const one = els.length === 1 ? els[0] : null;
    if (!one) els.forEach(e => h += `<div class="rb-sel ghost" style="left:${e.x}px;top:${e.y}px;width:${e.w}px;height:${e.h}px;border-width:${1 / z}px"></div>`);
    const b = selBox(els);
    const r = one ? rotOf(one) : 0;
    h += `<div class="rb-sel${one && one.locked ? " locked" : ""}" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;border-width:${1.5 / z}px${r ? `;transform:rotate(${r}deg)` : ""}">`;
    if (one && !one.locked && ST.editing !== one.id) {
      h += ["nw", "n", "ne", "e", "se", "s", "sw", "w"].map(k => `<i class="rb-h h-${k}" data-h="${k}" style="width:${hs}px;height:${hs}px;margin:${-hs / 2}px;border-width:${1.5 / z}px;cursor:${rCursor(k, r)}"></i>`).join("");
      const rs = 20 / z;
      h += `<i class="rb-rotstem" style="height:${18 / z}px;top:100%;width:${1.5 / z}px;margin-left:${-0.75 / z}px"></i><i class="rb-h h-rot" data-h="rot" title="Drag to rotate (Shift: 15° steps)" style="width:${rs}px;height:${rs}px;margin-left:${-rs / 2}px;top:calc(100% + ${18 / z}px);border-width:${1.5 / z}px"><svg viewBox="0 0 20 20" width="100%" height="100%" fill="none" stroke="#6739F5" stroke-width="2.2" stroke-linecap="round"><path d="M15 10a5 5 0 1 1-1.6-3.7"/><path d="M14 3.5v3.2h-3.2"/></svg></i>`;
    }
    if (one && one.locked) h += `<span class="rb-lockbadge" style="transform:scale(${1 / z})">🔒</span>`;
    const rotUI = one && !one.locked && ST.editing !== one.id;
    h += `<span class="rb-dims" style="transform:scale(${1 / z})${r ? ` rotate(${-r}deg)` : ""}${rotUI ? `;margin-top:${46 / z}px` : ""}">${ST.rotating && one ? Math.round(r) + "°" : `${Math.round(b.w)} × ${Math.round(b.h)}${r ? ` · ${r}°` : ""}`}</span></div>`;
  }
  (guides || []).forEach(g => h += g.v ? `<div class="rb-guide v" style="left:${g.p}px;width:${1 / z}px"></div>` : `<div class="rb-guide h" style="top:${g.p}px;height:${1 / z}px"></div>`);
  if (ST.marq) { const m = ST.marq; h += `<div class="rb-marq" style="left:${Math.min(m.x0, m.x1)}px;top:${Math.min(m.y0, m.y1)}px;width:${Math.abs(m.x1 - m.x0)}px;height:${Math.abs(m.y1 - m.y0)}px;border-width:${1 / z}px"></div>`; }
  ov.innerHTML = h;
  placeCtx();
}

/* ----- contextual toolbar (outside the scaled page so it keeps its size) ----- */
function placeCtx() {
  const bar = $q("#rb-ctx"); if (!bar) return;
  const els = selEls();
  if (!els.length || ST.drag) { bar.hidden = true; return; }
  const b = selBox(els), z = ST.zoom, host = $q("#rb-stage-host");
  const editing = ST.editing && els.length === 1 && els[0].type === "text";
  bar.innerHTML = editing ? textToolsHTML() : selToolsHTML(els);
  bar.hidden = false;
  const vis = host.parentElement.clientWidth - 16; bar.style.maxWidth = vis + "px"; bar.style.flexWrap = bar.scrollWidth > vis ? "wrap" : "nowrap";
  bar.style.whiteSpace = "normal";
  const top = host.offsetTop + b.y * z - bar.offsetHeight - 10, left = host.offsetLeft + (b.x + b.w / 2) * z - bar.offsetWidth / 2;
  bar.style.top = Math.max(host.offsetTop - bar.offsetHeight + 2, top < host.offsetTop + 4 && b.y * z > 60 ? top : top < 0 ? host.offsetTop + (b.y + b.h) * z + 10 : top) + "px";
  const sc = host.parentElement; bar.style.left = clamp(left, sc.scrollLeft + 4, Math.max(sc.scrollLeft + 4, sc.scrollLeft + sc.clientWidth - bar.offsetWidth - 4)) + "px";
}
const TB = (act, title, inner, extra) => `<button type="button" class="rb-tb" data-act="${act}" title="${title}" aria-label="${title}" ${extra || ""}>${inner}</button>`;
function selToolsHTML(els) {
  const one = els.length === 1 ? els[0] : null, grouped = els.some(e => e.group), locked = els.every(e => e.locked);
  return [one && one.type === "text" ? TB("edit", "Edit text (double-click)", "✎ Edit") : "",
    els.every(e => e.type === "text") ? TB("clearfmt", "Clear formatting: remove fonts, sizes and colours inside the text (e.g. from pasted text) so the box's settings apply", "<s>T</s>ₓ Clear") : "",
    one && (one.type === "image" || one.type === "video") ? TB("replace", "Replace", "⤒ Replace") : "",
    one && one.type === "widget" ? TB("data", "Data settings", "⚙ Data") : "",
    TB("dup", "Duplicate (Ctrl+D)", "⧉"), TB("front", "Bring forward", "⬆"), TB("back", "Send backward", "⬇"),
    els.length > 1 && !grouped ? TB("group", "Group (Ctrl+G)", "▣ Group") : "", grouped ? TB("ungroup", "Ungroup (Ctrl+Shift+G)", "▢ Ungroup") : "",
    els.length > 1 ? TB("alignmenu", "Align", "⫶ Align") : "",
    TB("rot90", "Rotate 90° clockwise (drag the round handle below the element for any angle)", "⟳"),
    TB("flipH", "Flip horizontally (mirror left to right)", `<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M10 2v16" stroke-dasharray="2 2"/><path d="M7.5 5L2.5 15h5z"/><path d="M12.5 5l5 10h-5z" fill="currentColor"/></svg>`),
    TB("flipV", "Flip vertically (mirror top to bottom)", `<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M2 10h16" stroke-dasharray="2 2"/><path d="M5 7.5L15 2.5v5z"/><path d="M5 12.5l10 5v-5z" fill="currentColor"/></svg>`),
    TB("lock", locked ? "Unlock" : "Lock", locked ? "🔓" : "🔒"), TB("del", "Delete (Del)", "🗑", 'class="rb-tb danger"')].join("");
}
function textToolsHTML() {
  return [TB("fmt:bold", "Bold", "<b>B</b>"), TB("fmt:italic", "Italic", "<i>I</i>"), TB("fmt:underline", "Underline", "<u>U</u>"), TB("fmt:strikeThrough", "Strikethrough", "<s>S</s>"),
    `<span class="rb-sep"></span>`, TB("fmt:insertUnorderedList", "Bulleted list", "• List"), TB("fmt:insertOrderedList", "Numbered list", "1. List"),
    TB("fmt:justifyLeft", "Align left", "⟸"), TB("fmt:justifyCenter", "Centre", "≡"), TB("fmt:justifyRight", "Align right", "⟹"),
    TB("clearfmt", "Clear formatting (the selected text, or all of it when nothing is selected)", "<s>T</s>ₓ"),
    `<span class="rb-sep"></span>`, TB("link", "Link", "🔗"), `<label class="rb-tb" title="Text colour">A<input type="color" data-act="fcolor" value="#17132b"></label>`,
    `<select class="rb-tbsel" data-act="field" title="Insert a field"><option value="">{ } Field</option>${FIELDS.map(([k, l]) => `<option value="${k}">${l}</option>`).join("")}</select>`,
    TB("done", "Done editing", "Done", 'class="rb-tb primary"')].join("");
}

/* ----- coordinates ----- */
function pagePoint(ev) {
  const pgEl = $q("#rb-stage-host .rb-page"); const r = pgEl.getBoundingClientRect();
  return [(ev.clientX - r.left) / ST.zoom, (ev.clientY - r.top) / ST.zoom];
}
function expandGroups(ids) {
  const pg = curPage(), gs = new Set(pg.elements.filter(e => ids.includes(e.id) && e.group).map(e => e.group));
  return pg.elements.filter(e => ids.includes(e.id) || (e.group && gs.has(e.group))).map(e => e.id);
}
function select(ids, add) {
  ids = expandGroups(ids);
  if (add) { const all = ST.sel.slice(); ids.forEach(id => { const i = all.indexOf(id); i < 0 ? all.push(id) : all.splice(i, 1); }); ST.sel = expandGroups(all); }
  else ST.sel = ids;
  if (ST.editing && !ST.sel.includes(ST.editing)) finishEdit();
  drawOverlay(); renderRight();
}

/* ----- snapping ----- */
function snapTargets(exclude) {
  const doc = ST.doc, [pw, ph] = pageDims(doc, curPage());
  const xs = [0, pw / 2, pw], ys = [0, ph / 2, ph];
  curPage().elements.forEach(e => { if (exclude.includes(e.id) || e.hidden) return; xs.push(e.x, e.x + e.w / 2, e.x + e.w); ys.push(e.y, e.y + e.h / 2, e.y + e.h); });
  return { xs, ys };
}
function snapAxis(cands, edges, th) {   // edges: positions of the moving box's edges; returns [delta, guidePos]
  let best = null;
  edges.forEach(ed => cands.forEach(c => { const d = c - ed; if (Math.abs(d) <= th && (!best || Math.abs(d) < Math.abs(best[0]))) best = [d, c]; }));
  return best;
}

/* ----- pointer interactions on the page ----- */
function onPointerDown(ev) {
  if (ev.button !== 0) return;
  const pgEl = ev.target.closest(".rb-page"); if (!pgEl) return;
  const handle = ev.target.closest(".rb-h");
  const elNode = ev.target.closest(".rb-el");
  if (ST.editing && elNode && elNode.dataset.id === ST.editing) return;   // let the caret work
  const [px, py] = pagePoint(ev);
  if (handle) return handle.dataset.h === "rot" ? startRotate(ev, px, py) : startResize(ev, handle.dataset.h, px, py);
  if (elNode) {
    const id = elNode.dataset.id;
    if (ev.shiftKey || ev.ctrlKey || ev.metaKey) { select([id], true); return; }
    if (!ST.sel.includes(id)) select(ev.altKey ? [id].filter(() => true) : [id]);
    if (ev.altKey) { ST.sel = [id]; drawOverlay(); renderRight(); }
    return startMove(ev, px, py);
  }
  // empty page: marquee
  if (ST.editing) finishEdit();
  if (!ev.shiftKey) { ST.sel = []; renderRight(); }
  ST.marq = { x0: px, y0: py, x1: px, y1: py, base: ev.shiftKey ? ST.sel.slice() : [] };
  const mv = e2 => { const [x, y] = pagePoint(e2); ST.marq.x1 = x; ST.marq.y1 = y; const m = ST.marq, l = Math.min(m.x0, m.x1), t = Math.min(m.y0, m.y1), r = Math.max(m.x0, m.x1), b = Math.max(m.y0, m.y1);
    ST.sel = [...new Set([...m.base, ...expandGroups(curPage().elements.filter(e => e.x < r && e.x + e.w > l && e.y < b && e.y + e.h > t).map(e => e.id))])]; drawOverlay(); };
  const up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); ST.marq = null; drawOverlay(); renderRight(); };
  addEventListener("pointermove", mv); addEventListener("pointerup", up);
}
function startMove(ev, px, py) {
  const pg = curPage();
  let moving = selEls().filter(e => !e.locked);
  if (!moving.length) return;
  // containers carry the elements sitting inside them
  const inside = pg.elements.filter(e => !e.locked && !moving.includes(e) && moving.some(c => c.type === "container" && pg.elements.indexOf(e) > pg.elements.indexOf(c) && e.x >= c.x - 1 && e.y >= c.y - 1 && e.x + e.w <= c.x + c.w + 1 && e.y + e.h <= c.y + c.h + 1));
  moving = moving.concat(inside);
  const orig = moving.map(e => [e, e.x, e.y]);
  const box0 = selBox(moving), ids = moving.map(e => e.id);
  const T0 = snapTargets(ids), th = 6 / ST.zoom;
  let moved = false;
  const nodes = new Map(moving.map(e => [e.id, $q(`#rb-stage-host .rb-el[data-id="${e.id}"]`)]));
  const mv = e2 => {
    const [x, y] = pagePoint(e2); let dx = x - px, dy = y - py;
    if (!moved && Math.hypot(dx, dy) * ST.zoom < 3) return;
    moved = true; ST.drag = true;
    const guides = [];
    if (ST.snap && !e2.altKey) {
      const bx = box0.x + dx, by = box0.y + dy;
      const sx = snapAxis(T0.xs, [bx, bx + box0.w / 2, bx + box0.w], th), sy = snapAxis(T0.ys, [by, by + box0.h / 2, by + box0.h], th);
      if (sx) { dx += sx[0]; guides.push({ v: 1, p: sx[1] }); } else if (ST.grid) dx = Math.round((box0.x + dx) / ST.grid) * ST.grid - box0.x;
      if (sy) { dy += sy[0]; guides.push({ v: 0, p: sy[1] }); } else if (ST.grid) dy = Math.round((box0.y + dy) / ST.grid) * ST.grid - box0.y;
    }
    if (e2.shiftKey) { if (Math.abs(dx) > Math.abs(dy)) dy = 0; else dx = 0; }
    orig.forEach(([e, ox, oy]) => { e.x = Math.round(ox + dx); e.y = Math.round(oy + dy); const n = nodes.get(e.id); if (n) { n.style.left = e.x + "px"; n.style.top = e.y + "px"; } });
    drawOverlay(guides);
  };
  const up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); ST.drag = false;
    if (moved) { commit("move"); renderStage(); renderNavSoon(); renderRight(); } else drawOverlay(); };
  addEventListener("pointermove", mv); addEventListener("pointerup", up);
}
function startResize(ev, h, px, py) {
  ev.stopPropagation();
  const e = selEls()[0]; if (!e || e.locked) return;
  const o = { x: e.x, y: e.y, w: e.w, h: e.h };
  const ratio = e.type === "image" && e.props.ratio && e.props.ratio !== "free" ? (() => { const [a, b] = e.props.ratio.split(":").map(Number); return a / b; })() : null;
  const T0 = snapTargets([e.id]), th = 6 / ST.zoom;
  const node = $q(`#rb-stage-host .rb-el[data-id="${e.id}"]`);
  const rot = rotOf(e), rad = rot * Math.PI / 180, cs = Math.cos(rad), sn0 = Math.sin(rad);
  const mv = e2 => {
    ST.drag = true;
    const [x, y] = pagePoint(e2); let dx = x - px, dy = y - py; const guides = [];
    if (rot) { const lx = dx * cs + dy * sn0, ly = -dx * sn0 + dy * cs; dx = lx; dy = ly; }   // pointer movement in the element's own axes
    let { x: nx, y: ny, w: nw, h: nh } = o;
    const sn = (val, cands, vertical) => { if (!ST.snap || e2.altKey || rot) return val; const s = snapAxis(cands, [val], th); if (s) { guides.push({ v: vertical ? 1 : 0, p: s[1] }); return val + s[0]; } return ST.grid ? Math.round(val / ST.grid) * ST.grid : val; };
    if (h.includes("e")) nw = sn(o.x + o.w + dx, T0.xs, 1) - o.x;
    if (h.includes("w")) { const l = sn(o.x + dx, T0.xs, 1); nw = o.x + o.w - l; nx = l; }
    if (h.includes("s")) nh = sn(o.y + o.h + dy, T0.ys, 0) - o.y;
    if (h.includes("n")) { const t = sn(o.y + dy, T0.ys, 0); nh = o.y + o.h - t; ny = t; }
    const keep = ratio || (e2.shiftKey ? o.w / o.h : null);
    if (keep && h.length === 2) { nh = nw / keep; if (h.includes("n")) ny = o.y + o.h - nh; }
    else if (keep && (h === "e" || h === "w")) nh = nw / keep; else if (keep) { nw = nh * keep; if (h === "n" || h === "s") { /* width follows */ } }
    if (nw < 8) { if (h.includes("w")) nx -= 8 - nw; nw = 8; }
    if (nh < 6) { if (h.includes("n")) ny -= 6 - nh; nh = 6; }
    if (rot) {   // keep the opposite edge or corner where it was on the page
      const ax = h.includes("e") ? -1 : h.includes("w") ? 1 : 0, ay = h.includes("s") ? -1 : h.includes("n") ? 1 : 0;
      const P = (cx, cy, w, hh) => [cx + (ax * w / 2) * cs - (ay * hh / 2) * sn0, cy + (ax * w / 2) * sn0 + (ay * hh / 2) * cs];
      const [ox0, oy0] = P(o.x + o.w / 2, o.y + o.h / 2, o.w, o.h), [ox1, oy1] = P(nx + nw / 2, ny + nh / 2, nw, nh);
      nx += ox0 - ox1; ny += oy0 - oy1;
    }
    Object.assign(e, { x: Math.round(nx), y: Math.round(ny), w: Math.round(nw), h: Math.round(nh) });
    if (node) { Object.assign(node.style, { left: e.x + "px", top: e.y + "px", width: e.w + "px", height: e.h + "px" }); }
    if (node && e.type === "widget" && /^(kpi|paidkpi|paidsummary|paidviews|xstats)$/.test(e.props.kind)) node.innerHTML = elInner(e, ST.doc, fieldValues(ST.doc, ST.page, ST.doc.pages.length), "edit");   // metric text follows the box live
    drawOverlay(guides);
  };
  const up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); ST.drag = false; commit("resize"); renderStage(); renderNavSoon(); renderRight(); };
  addEventListener("pointermove", mv); addEventListener("pointerup", up);
}

function rCursor(k, r) {   // resize cursor that follows the element's rotation
  const base = { n: 0, ne: 45, e: 90, se: 135, s: 180, sw: 225, w: 270, nw: 315 }[k], a = ((base + r) % 180 + 180) % 180;
  return ["ns-resize", "nesw-resize", "ew-resize", "nwse-resize"][Math.round(a / 45) % 4];
}
function startRotate(ev, px, py) {
  ev.stopPropagation();
  const e = selEls()[0]; if (!e || e.locked) return;
  const cx = e.x + e.w / 2, cy = e.y + e.h / 2, node = $q(`#rb-stage-host .rb-el[data-id="${e.id}"]`);
  const a0 = Math.atan2(py - cy, px - cx) * 180 / Math.PI, r0 = rotOf(e);
  const mv = e2 => {
    ST.drag = true; ST.rotating = true;
    const [x, y] = pagePoint(e2);
    let r = r0 + Math.atan2(y - cy, x - cx) * 180 / Math.PI - a0;
    r = ((r % 360) + 360) % 360;
    if (e2.shiftKey) r = Math.round(r / 15) * 15;
    else { const near = Math.round(r / 45) * 45; if (Math.abs(r - near) < 3) r = near; else r = Math.round(r); }   // settle on 0, 45, 90… when close
    e.rot = r % 360;
    if (node) { node.style.transform = tfOf(e); }
    drawOverlay();
  };
  const up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); ST.drag = false; ST.rotating = false; commit("rotate"); renderStage(); renderNavSoon(); renderRight(); };
  addEventListener("pointermove", mv); addEventListener("pointerup", up);
}

/* ----- text editing ----- */
function startEdit(id) {
  const e = findEl(id); if (!e || e.type !== "text" || e.locked) return;
  ST.sel = [id]; ST.editing = id; renderStage(); renderRight();
}
/* after a double-click opens a text box, select the word under the pointer (not just a caret at the end) */
function selectWordAt(x, y) {
  const box = $q(`#rb-stage-host .rb-el[data-id="${ST.editing}"] .rb-txt`); if (!box) return;
  const r = document.caretRangeFromPoint ? document.caretRangeFromPoint(x, y) : (() => { const p = document.caretPositionFromPoint && document.caretPositionFromPoint(x, y); if (!p) return null; const q = document.createRange(); q.setStart(p.offsetNode, p.offset); return q; })();
  if (!r || !box.contains(r.startContainer)) return;
  const n = r.startContainer, s = getSelection();
  if (n.nodeType !== 3) { s.removeAllRanges(); s.addRange(r); return; }
  const t = n.nodeValue; let a = r.startOffset, b = r.startOffset;
  while (a > 0 && /\S/.test(t[a - 1])) a--;
  while (b < t.length && /\S/.test(t[b])) b++;
  const w = document.createRange(); w.setStart(n, a); w.setEnd(n, b); s.removeAllRanges(); s.addRange(w);
}
function finishEdit() {
  const id = ST.editing; if (!id) return;
  const node = $q(`#rb-stage-host .rb-el[data-id="${id}"] .rb-txt`), e = findEl(id);
  ST.editing = null;
  if (node && e) { const html = cleanHTML(node.innerHTML); if (html !== e.props.html) { e.props.html = html; commit("text"); } }
  renderStage(); renderNavSoon(); renderRight();
}
function fitTextHeight(id) {
  const e = findEl(id), node = $q(`#rb-stage-host .rb-el[data-id="${id}"]`); if (!e || !node) return;
  const t = $q(".rb-txt", node), need = t.scrollHeight + 2 * (e.style.pad || 0) + 2 * (e.style.borderW || 0);
  if (need > e.h) { e.h = Math.ceil(need); node.style.height = e.h + "px"; drawOverlay(); }
}
function execFmt(cmd, val) { document.execCommand("styleWithCSS", false, true); document.execCommand(cmd, false, val); const id = ST.editing; if (id) fitTextHeight(id); }

/* ----- element operations ----- */
function addElement(e, opts = {}) {
  const pg = curPage(), [pw, ph] = pageDims(ST.doc, pg);
  if (!opts.keepPos && !opts.at) { e.x = Math.round((pw - e.w) / 2); e.y = Math.round(Math.min(ph - e.h - 40, Math.max(90, ph / 2 - e.h / 2))); }
  if (opts.at) { e.x = Math.round(clamp(opts.at[0] - e.w / 2, 0, pw - Math.min(e.w, pw))); e.y = Math.round(clamp(opts.at[1] - e.h / 2, 0, ph - Math.min(e.h, ph))); }
  pg.elements.push(e); ST.sel = [e.id]; commit("add"); renderStage(); renderNavSoon(); renderRight();
}
function addKind(kind, at) {
  const doc = ST.doc;
  if (kind === "pagebreak") { insertPage(ST.page + 1); return; }
  if (kind === "header" || kind === "footer") { doc[kind].enabled = true; curPage()[kind] = "inherit"; commit(kind); ST.sel = []; ST.rtab = kind; renderAll(); return; }
  if (kind === "columns") {
    const n = 2, [pw] = pageDims(doc, curPage()), gap = 16, W = Math.min(698, pw - 96), cw = (W - gap * (n - 1)) / n, g = uid("g"), y = at ? at[1] - 100 : 160;
    const els = Array.from({ length: n }, (_, i) => { const c = makeEl("container", doc); Object.assign(c, { x: Math.round((pw - W) / 2 + i * (cw + gap)), y: Math.round(y), w: Math.round(cw), h: 200, group: g, name: "Column " + (i + 1) }); return c; });
    curPage().elements.push(...els); ST.sel = els.map(e => e.id); commit("columns"); renderStage(); renderNavSoon(); renderRight(); return;
  }
  const e = makeEl(kind, doc); if (!e) return;
  addElement(e, { at });
  if (kind === "image" && !at) pickFile("image", f => uploadInto(e.id, f));
}
function dupSel(dx = 16, dy = 16) {
  const pg = curPage(), els = selEls(); if (!els.length) return;
  const gmap = {}, out = els.map(e => { const c = clone(e); c.id = uid(); c.x += dx; c.y += dy; c.locked = false; if (c.group) c.group = gmap[c.group] = gmap[c.group] || uid("g"); return c; });
  pg.elements.push(...out); ST.sel = out.map(e => e.id); commit("duplicate"); renderStage(); renderNavSoon(); renderRight();
}
function delSel() {
  const pg = curPage(), els = selEls().filter(e => !e.locked); if (!els.length) return;
  pg.elements = pg.elements.filter(e => !els.includes(e)); ST.sel = []; ST.editing = null; commit("delete"); renderStage(); renderNavSoon(); renderRight();
}
function copySel(cut) {
  const els = selEls(); if (!els.length) return;
  ST.clip = { page: curPage().id, els: clone(els) };
  try { localStorage.setItem("sentimeter-rb-clip", JSON.stringify(ST.clip)); } catch (e) {}
  if (cut) delSel();
  toast(`${cut ? "Cut" : "Copied"} ${els.length} element${els.length > 1 ? "s" : ""}`);
}
function paste() {
  let clip = ST.clip; try { clip = JSON.parse(localStorage.getItem("sentimeter-rb-clip")) || clip; } catch (e) {}
  if (!clip || !clip.els || !clip.els.length) return;
  const same = clip.page === curPage().id, gmap = {};
  const out = clip.els.map(e => { const c = clone(e); c.id = uid(); if (same) { c.x += 16; c.y += 16; } if (c.group) c.group = gmap[c.group] = gmap[c.group] || uid("g"); return c; });
  if (same) { ST.clip = { ...clip, els: out.map(clone) }; try { localStorage.setItem("sentimeter-rb-clip", JSON.stringify(ST.clip)); } catch (e) {} }
  curPage().elements.push(...out); ST.sel = out.map(e => e.id); commit("paste"); renderStage(); renderNavSoon(); renderRight();
}
function layer(dir) {
  const pg = curPage(), ids = ST.sel; if (!ids.length) return;
  let a = pg.elements;
  if (dir === "top") a = a.filter(e => !ids.includes(e.id)).concat(a.filter(e => ids.includes(e.id)));
  else if (dir === "bottom") a = a.filter(e => ids.includes(e.id)).concat(a.filter(e => !ids.includes(e.id)));
  else if (dir === "up") { for (let i = a.length - 2; i >= 0; i--) if (ids.includes(a[i].id) && !ids.includes(a[i + 1].id)) [a[i], a[i + 1]] = [a[i + 1], a[i]]; }
  else { for (let i = 1; i < a.length; i++) if (ids.includes(a[i].id) && !ids.includes(a[i - 1].id)) [a[i], a[i - 1]] = [a[i - 1], a[i]]; }
  pg.elements = a; commit("layer"); renderStage(); renderNavSoon(); renderRight();
}
function groupSel(on) {
  const els = selEls(); if (on && els.length < 2) return;
  const g = on ? uid("g") : "";
  els.forEach(e => e.group = g); commit(on ? "group" : "ungroup"); drawOverlay(); renderRight();
}
function lockSel() { const els = selEls(); const to = !els.every(e => e.locked); els.forEach(e => e.locked = to); commit("lock"); renderStage(); renderRight(); }
function alignSel(how) {
  const els = selEls().filter(e => !e.locked); if (!els.length) return;
  const [pw, ph] = pageDims(ST.doc, curPage());
  const B = els.length > 1 ? selBox(els) : { x: 0, y: 0, w: pw, h: ph };
  if (how === "dh" || how === "dv") {
    if (els.length < 3) return toast("Select three or more elements to distribute");
    const k = how === "dh" ? ["x", "w"] : ["y", "h"], s = els.slice().sort((a, b) => a[k[0]] - b[k[0]]);
    const tot = s.reduce((a, e) => a + e[k[1]], 0), span = B[k[1]], gap = (span - tot) / (s.length - 1);
    let p = B[k[0]]; s.forEach(e => { e[k[0]] = Math.round(p); p += e[k[1]] + gap; });
  } else els.forEach(e => {
    if (how === "l") e.x = B.x; if (how === "c") e.x = Math.round(B.x + (B.w - e.w) / 2); if (how === "r") e.x = B.x + B.w - e.w;
    if (how === "t") e.y = B.y; if (how === "m") e.y = Math.round(B.y + (B.h - e.h) / 2); if (how === "b") e.y = B.y + B.h - e.h;
  });
  commit("align"); renderStage(); renderNavSoon(); renderRight();
}
function nudge(dx, dy) { const els = selEls().filter(e => !e.locked); if (!els.length) return; els.forEach(e => { e.x += dx; e.y += dy; }); commit("nudge"); renderStage(); renderNavSoon(); renderRight(); }
function moveToPage(pi, copy) {
  const els = selEls(); if (!els.length || pi === ST.page) return;
  const tgt = ST.doc.pages[pi]; const out = clone(els).map(e => (copy ? Object.assign(e, { id: uid() }) : e));
  tgt.elements.push(...out);
  if (!copy) curPage().elements = curPage().elements.filter(e => !ST.sel.includes(e.id));
  ST.page = pi; ST.sel = out.map(e => e.id); commit(copy ? "copy to page" : "move to page"); renderAll();
  toast(`${copy ? "Copied" : "Moved"} to ${tgt.name}`);
}
function moveOverflow() {
  const doc = ST.doc, pg = curPage(), [pw, ph] = pageDims(doc, pg);
  const over = overflowEls(doc, ST.page); if (!over.length) return;
  const top = Math.min(...over.map(e => e.y)), np = newPage(pg.name + " (cont.)");
  np.orientation = pg.orientation; np.bg = pg.bg;
  const off = top - (showHF(doc, ST.page, "header") ? doc.header.height + 24 : 40);
  over.forEach(e => { e.y = Math.max(0, e.y - off); np.elements.push(e); });
  pg.elements = pg.elements.filter(e => !over.includes(e));
  doc.pages.splice(ST.page + 1, 0, np); ST.page += 1; ST.sel = []; commit("overflow"); renderAll();
}

/* ----- page names: typed names can use {{fields}}; "Page 3" / "… copy" names follow the page's heading ----- */
const autoName = n => !n || /^Page \d+$/i.test(n) || /\bcopy(\s*\d+)?$/i.test(n);
function pageLabel(doc, i) {
  const p = doc.pages[i], vals = fieldValues(doc, i, doc.pages.length), plain = h => { const d = document.createElement("div"); d.innerHTML = h; return (d.textContent || "").replace(/\s+/g, " ").trim(); };
  if (!autoName(p.name)) return plain(fillFields(esc(p.name), vals)) || p.name;
  const texts = p.elements.filter(e => e.type === "text" && !e.hidden && plain(e.props.html || "")).sort((a, b) => a.y - b.y || a.x - b.x);
  const h = texts.find(e => (+e.props.size || 0) >= 20) || texts[0];
  const t = h ? plain(fillFields(cleanHTML(h.props.html), vals)) : "";
  return t ? (t.length > 48 ? t.slice(0, 46) + "…" : t) : p.name || "Page " + (i + 1);
}
function renamePageInline(i, el) {
  const p = ST.doc.pages[i]; if (!p || !el || el.querySelector("input")) return;
  const w = Math.max(80, el.getBoundingClientRect().width);
  el.innerHTML = `<input type="text" class="rb-pn-in" value="${esc(autoName(p.name) ? pageLabel(ST.doc, i) : p.name)}" style="width:${w}px" aria-label="Page name" placeholder="Page name or {{field}}">`;
  const inp = el.querySelector("input"); inp.focus(); inp.select(); ST.renaming = true;
  let done = false;
  const finish = save => { if (done) return; done = true; ST.renaming = false; const v = inp.value.trim();
    if (save && v && v !== p.name) { p.name = v.slice(0, 120); commit("rename page"); }
    renderNav(); renderStage(); if (ST.rtab === "page" || !ST.sel.length) renderRight(); };
  inp.addEventListener("keydown", ev => { ev.stopPropagation(); if (ev.key === "Enter") finish(true); if (ev.key === "Escape") finish(false); });
  inp.addEventListener("blur", () => finish(true));
  inp.addEventListener("click", ev => ev.stopPropagation()); inp.addEventListener("mousedown", ev => ev.stopPropagation());
}
document.addEventListener("dblclick", ev => { const t = ev.target.closest && ev.target.closest("#rb-pagebar .rb-pname"); if (!t || !ST || !ST.doc) return;   // the thumbnails use the nav's own double-click
  ev.preventDefault(); renamePageInline(ST.page, t); });

/* ----- pages ----- */
function insertPage(at, src) {
  const p = src ? Object.assign(clone(src), { id: uid("p"), name: src.name + " copy" }) : newPage("Page " + (ST.doc.pages.length + 1));
  if (src) p.elements.forEach(e => { e.id = uid(); });
  ST.doc.pages.splice(at, 0, p); ST.page = at; ST.sel = []; commit("page"); renderAll();
}
function deletePage(pi) {
  if (ST.doc.pages.length < 2) return toast("A report needs at least one page");
  ST.doc.pages.splice(pi, 1); ST.page = clamp(ST.page >= pi ? ST.page - 1 : ST.page, 0, ST.doc.pages.length - 1); ST.sel = []; commit("delete page"); renderAll();
}
function movePage(from, to) {
  if (from === to) return; const [p] = ST.doc.pages.splice(from, 1); ST.doc.pages.splice(to, 0, p); ST.page = to; commit("reorder"); renderAll();
}
let navTimer = null;
function renderNavSoon() { clearTimeout(navTimer); navTimer = setTimeout(renderNav, 350); }
function renderNav() {
  const nav = $q("#rb-nav"); if (!nav || ST.renaming) return;   // not while a page name is being typed
  const doc = ST.doc, TW = 104;
  nav.innerHTML = doc.pages.map((p, i) => { const [pw, ph] = pageDims(doc, p), s = TW / pw;
    const lbl = pageLabel(doc, i);
    return `<div class="rb-th${i === ST.page ? " on" : ""}" draggable="true" data-pi="${i}" title="${esc(lbl)} · double-click the name to rename"><div class="rb-thv" style="width:${TW}px;height:${Math.round(ph * s)}px"><div style="transform:scale(${s});transform-origin:0 0;width:${pw}px;height:${ph}px">${pageHTML(doc, i, "thumb")}</div></div>
      <div class="rb-thl"><span class="n">${i + 1}</span><span class="t">${esc(lbl)}</span><button type="button" class="rb-thm" data-pmenu="${i}" aria-label="Page options">⋯</button></div></div>`; }).join("") +
    `<button type="button" class="rb-addpage" data-act="addpage">+ Add page</button>`;
  fitLr(nav);
}

/* ----- uploads ----- */
function pickFile(kind, cb) {
  const i = document.createElement("input"); i.type = "file";
  i.accept = kind === "video" ? "video/mp4,video/webm,video/quicktime" : "image/png,image/jpeg,image/webp,image/gif";
  i.onchange = () => i.files[0] && cb(i.files[0]); i.click();
}
async function shrinkImage(f) {
  if (f.type === "image/gif" || f.size < 1.5e6) return f;
  const url = URL.createObjectURL(f);
  try {
    const img = new Image(); await new Promise((ok, bad) => { img.onload = ok; img.onerror = bad; img.src = url; });
    const s = Math.min(1, 2400 / Math.max(img.naturalWidth, img.naturalHeight)); if (s === 1 && f.size < 6e6) return f;
    const c = document.createElement("canvas"); c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const type = f.type === "image/png" ? "image/png" : "image/jpeg";
    return await new Promise(r => c.toBlob(b => r(b || f), type, .9));
  } catch (e) { return f; } finally { URL.revokeObjectURL(url); }
}
function uploadAsset(blob, type, onp) {
  return new Promise((ok, bad) => {
    const x = new XMLHttpRequest(); x.open("POST", "api/upload/rb/assets"); x.setRequestHeader("Content-Type", type); x.withCredentials = true;
    x.upload.onprogress = e => e.lengthComputable && onp && onp(e.loaded / e.total);
    x.onload = () => { let j = {}; try { j = JSON.parse(x.responseText); } catch (e) {}
      if (x.status === 413) return bad(new Error("The server doesn't accept large uploads yet. It updates itself within about 10 minutes; try again then."));
      x.status === 200 && j.url ? ok(j.url) : bad(new Error(j.error || "Upload failed (" + x.status + ")")); };
    x.onerror = () => bad(new Error("The upload was interrupted.")); x.send(blob);
  });
}
async function videoThumb(f) {
  const url = URL.createObjectURL(f);
  try {
    const v = document.createElement("video"); v.muted = true; v.src = url; v.preload = "auto";
    await new Promise((ok, bad) => { v.onloadeddata = ok; v.onerror = bad; setTimeout(bad, 15000); });
    v.currentTime = Math.min(1, (v.duration || 2) / 3); await new Promise(ok => { v.onseeked = ok; setTimeout(ok, 4000); });
    const c = document.createElement("canvas"); const s = Math.min(1, 1280 / v.videoWidth); c.width = v.videoWidth * s; c.height = v.videoHeight * s;
    c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
    return await new Promise(r => c.toBlob(r, "image/jpeg", .86));
  } catch (e) { return null; } finally { URL.revokeObjectURL(url); }
}
async function uploadFile(f, onp) {
  if (f.type.startsWith("video/")) {
    const th = await videoThumb(f);
    const src = await uploadAsset(f, f.type, onp);
    const thumb = th ? await uploadAsset(th, "image/jpeg") : "";
    ST.doc.assets = (ST.doc.assets || []).concat([{ type: "video", url: src, thumb, name: f.name }]).slice(-60);
    return { type: "video", src, thumb, name: f.name };
  }
  const blob = await shrinkImage(f);
  const url = await uploadAsset(blob, blob.type || f.type, onp);
  ST.doc.assets = (ST.doc.assets || []).concat([{ type: "image", url, name: f.name }]).slice(-60);
  return { type: "image", src: url, name: f.name };
}
async function uploadInto(id, f) {
  toast("Uploading " + f.name + "…", 60000);
  try {
    const r = await uploadFile(f, p => toast(`Uploading ${f.name}… ${Math.round(p * 100)}%`, 60000));
    const e = findEl(id);
    if (e && e.type === "image" && r.type === "image") e.props.src = r.src;
    else if (e && e.type === "video") { if (r.type === "video") { e.props.src = r.src; e.props.thumb = r.thumb || e.props.thumb; if (!e.props.title || e.props.title === "Video title") e.props.title = r.name.replace(/\.\w+$/, ""); } else e.props.thumb = r.src; }
    commit("upload"); renderStage(); renderNavSoon(); renderRight(); renderLeft(); toast("Uploaded");
  } catch (err) { toast(err.message, 6000, true); }
}
async function dropFiles(files, at) {
  for (const f of files) {
    if (!/^(image|video)\//.test(f.type)) { toast("Drop images or videos", 4000, true); continue; }
    const e = makeEl(f.type.startsWith("video/") ? "video" : "image", ST.doc);
    addElement(e, { at }); await uploadInto(e.id, f);
  }
}

/* ----- toast ----- */
let toastT = null;
function toast(msg, ms = 2600, bad) {
  let t = $q("#rb-toast"); if (!t) return;
  t.textContent = msg; t.className = "rb-toast show" + (bad ? " bad" : "");
  clearTimeout(toastT); toastT = setTimeout(() => t.className = "rb-toast", ms);
}

/* ===== Left (library), right (properties) and top panels ===== */
const getPath = (o, p) => p.split(".").reduce((a, k) => a == null ? a : a[k], o);
const setPath = (o, p, v) => { const ks = p.split("."); const last = ks.pop(); const t = ks.reduce((a, k) => a[k] = a[k] == null ? {} : a[k], o); t[last] = v; };
const opt = (v, l, cur) => `<option value="${esc(v)}" ${String(cur) === String(v) ? "selected" : ""}>${esc(l)}</option>`;

/* field builders: data-k = path on selected elements, data-pg = path on current page, data-d = path on the document */
function F(label, ctl, hint) { return `<label class="rb-f"><span>${label}</span>${ctl}${hint ? `<em>${hint}</em>` : ""}</label>`; }
function inNum(attr, v, o = {}) { return `<input type="number" ${attr} value="${v ?? ""}" ${o.min != null ? `min="${o.min}"` : ""} ${o.max != null ? `max="${o.max}"` : ""} step="${o.step || 1}">`; }
function inTxt(attr, v, ph) { return `<input type="text" ${attr} value="${esc(v || "")}" placeholder="${esc(ph || "")}">`; }
/* recently used colours (this browser): shown under every colour input */
const RC_KEY = "sentimeter-rb-recent-colors";
function recentColors() { if (RC_MEM) return RC_MEM.slice(0, 16); try { return (JSON.parse(localStorage.getItem(RC_KEY) || "[]") || []).filter(c => /^#[0-9a-f]{6}$/i.test(c)).slice(0, 16); } catch (e) { return []; } }
let RC_MEM = null, RC_T = null;   // kept with the login (server), mirrored in this browser
function rcSet(L) { RC_MEM = L; try { localStorage.setItem(RC_KEY, JSON.stringify(L)); } catch (e) {} }
function rememberColor(c) { if (!/^#[0-9a-f]{6}$/i.test(c || "")) return; c = c.toUpperCase();
  const L = [c].concat(recentColors().filter(x => x.toUpperCase() !== c)).slice(0, 16); rcSet(L);
  clearTimeout(RC_T); RC_T = setTimeout(() => smaApi("/rb/prefs", { method: "PUT", body: JSON.stringify({ recent_colors: RC_MEM || L }) }).catch(() => {}), 1200); }
/* on load: the account's colours first, then any only this browser had (sent back so they're kept too) */
smaApi("/rb/prefs").then(j => { const srv = ((j && j.prefs) || {}).recent_colors || [], loc = recentColors();
  const L = [...new Set(srv.concat(loc).map(x => x.toUpperCase()))].slice(0, 16); rcSet(L);
  if (loc.some(x => !srv.includes(x.toUpperCase()))) smaApi("/rb/prefs", { method: "PUT", body: JSON.stringify({ recent_colors: L }) }).catch(() => {}); }).catch(() => {});
function recentColorsHTML() { const L = recentColors(); return L.length ? `<span class="rb-rc" title="Recently used colours">${L.map(c => `<button type="button" data-rc="${c}" title="${c}" style="background:${c}"></button>`).join("")}</span>` : ""; }
function inCol(attr, v) { return `<span class="rb-colw"><span class="rb-col${v === "transparent" ? " is-transp" : ""}"><input type="color" ${attr} value="${/^#[0-9a-f]{6}$/i.test(v || "") ? v : "#ffffff"}"><input type="text" ${attr} value="${esc(v || "")}" placeholder="none" class="hex"><button type="button" class="rb-transp" title="Transparent (no colour)" aria-label="Transparent"></button></span>${recentColorsHTML()}</span>`; }
function inSel(attr, opts, v) { return `<select ${attr}>${opts.map(([a, b]) => opt(a, b, v)).join("")}</select>`; }
function inChk(attr, v, label) { return `<label class="rb-chk"><input type="checkbox" ${attr} ${v ? "checked" : ""}> ${label}</label>`; }
function inRange(attr, v, min, max, step) { return `<span class="rb-rng"><input type="range" ${attr} value="${v}" min="${min}" max="${max}" step="${step}"><output>${v}</output></span>`; }
const K = p => `data-k="${p}"`, PG = p => `data-pg="${p}"`, D = p => `data-d="${p}"`;

/* ----- left: library ----- */
const CONTENT_ITEMS = [["heading", "Heading"], ["subheading", "Subheading"], ["text", "Text"], ["image", "Image"], ["video", "Video"], ["divider", "Divider"],
  ["spacer", "Spacer"], ["container", "Container"], ["columns", "Columns"]];
const PAGE_ITEMS = [["header", "Header"], ["footer", "Footer"], ["pagebreak", "Page break"]];
function tile(kind, label, ic) { return `<button type="button" class="rb-tile" draggable="true" data-kind="${kind}" title="Drag onto the page, or click to add">${icon(ic || kind, 20)}<span>${esc(label)}</span></button>`; }
function renderLeft() {
  const L = $q("#rb-left"); if (!L) return;
  const tab = ST.ltab || "el", q = (ST.lq || "").toLowerCase();
  const m = l => !q || l.toLowerCase().includes(q);
  let body = "";
  if (tab === "el") {
    const sec = (id, title, items) => items.length ? `<details class="rb-sec" ${ST.closed && ST.closed[id] ? "" : "open"} data-sec="${id}"><summary>${title}</summary><div class="rb-tiles">${items.join("")}</div></details>` : "";
    body = `<input type="search" class="rb-search" id="rb-lq" placeholder="Search elements…" value="${esc(ST.lq || "")}">` +
      (isPaidDoc(ST.doc) ? [PAID_GROUP] : [...WIDGET_GROUPS, PAID_GROUP]).map(([g, ks]) => sec("w-" + g, "Analytics · " + g, ks.filter(k => m(WIDGETS[k].label)).map(k => tile(k, WIDGETS[k].label, WIDGETS[k].ic)))).join("") +
      sec("content", "Custom content", CONTENT_ITEMS.filter(([, l]) => m(l)).map(([k, l]) => tile(k, l))) +
      sec("shapes", "Shapes", SHAPES.filter(([, l]) => m(l)).map(([k, l]) => `<button type="button" class="rb-tile" draggable="true" data-kind="shape:${k}" title="${esc(l)}: drag onto the page, or click to add"><svg width="22" height="22" viewBox="-6 -6 112 112" style="overflow:visible"><g fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="7" stroke-linejoin="round">${shapeSVG(k)}</g></svg><span>${esc(l)}</span></button>`)) +
      sec("icons", "Social media icons", Object.entries(SOCIAL_ICONS).filter(([, I]) => m(I.l) || m("social icon")).map(([k, I]) => `<button type="button" class="rb-tile" draggable="true" data-kind="icon:${k}" title="${esc(I.l)} icon: drag onto the page, or click to add"><svg width="22" height="22" viewBox="0 0 ${I.w} ${I.h}"><path fill="${I.c === "#FFFC00" ? "#E6C800" : I.c === "#000000" ? "currentColor" : I.c}" d="${I.d}"/></svg><span>${esc(I.l)}</span></button>`)) +
      sec("page", "Page elements", PAGE_ITEMS.filter(([, l]) => m(l)).map(([k, l]) => tile(k, l))) +
      sec("fields", "Custom fields", FIELDS.filter(([, l]) => m(l)).map(([k, l]) => `<button type="button" class="rb-tile wide" draggable="true" data-kind="field:${k}" title="Insert {{${k}}}">${icon("field", 18)}<span>${esc(l)}</span></button>`));
  } else if (tab === "tpl") {
    body = `<p class="rb-note">Applying a template replaces this report's pages (undo with Ctrl+Z), or adds its pages at the end.</p>` +
      (isPaidDoc(ST.doc) ? PAID_TEMPLATE_LIST : TEMPLATE_LIST).map(([k, n, d]) => `<div class="rb-tplrow"><b>${esc(n)}</b><span>${esc(d)}</span><div><button type="button" class="rb-mini" data-tpl="b:${k}" data-how="replace">Replace pages</button><button type="button" class="rb-mini" data-tpl="b:${k}" data-how="add">Add pages</button></div></div>`).join("") +
      `<div class="rb-subh">Saved templates</div>` + ((LIST.items || []).filter(i => i.kind === "template" && (i.type === "paid") === isPaidDoc(ST.doc)).map(i => `<div class="rb-tplrow"><b>${esc(i.name)}</b><span>${i.pages} page${i.pages === 1 ? "" : "s"}${i.template_for ? " · " + esc(brandName(i.template_for)) : ""}</span><div><button type="button" class="rb-mini" data-tpl="s:${i.id}" data-how="replace">Replace pages</button><button type="button" class="rb-mini" data-tpl="s:${i.id}" data-how="add">Add pages</button></div></div>`).join("") || `<p class="rb-note">None yet. Use <b>Save as Template</b> in the toolbar.</p>`);
  } else {
    const b = SMA.brands.find(x => x.id === ST.doc.brand);
    const assets = (ST.doc.assets || []).slice().reverse();
    body = `<div class="rb-up"><button type="button" class="btn primary" data-act="upload">Upload image or video</button><p class="rb-note">Or drop files straight onto the page. Images up to 15 MB, videos up to 500 MB.</p></div>
      <div class="rb-subh">Logos</div><div class="rb-assets">${b && b.logo ? `<button type="button" class="rb-asset" data-asset="${esc(logoUrl(b))}" data-atype="image" title="${esc(b.name)} logo"><img src="${esc(logoUrl(b))}" alt=""></button>` : ""}<button type="button" class="rb-asset dark" data-asset="stark-logo.png" data-atype="image" title="Agency logo"><img src="stark-logo.png" alt=""></button></div>
      <div class="rb-subh">Uploaded to this report</div>${assets.length ? `<div class="rb-assets">${assets.map(a => `<button type="button" class="rb-asset" data-asset="${esc(a.url)}" data-atype="${a.type}" data-thumb="${esc(a.thumb || "")}" title="${esc(a.name || "")}">${a.type === "video" ? (a.thumb ? `<img src="${esc(a.thumb)}" alt="">` : "") + `<i>▶</i>` : `<img src="${esc(a.url)}" alt="">`}</button>`).join("")}</div>` : `<p class="rb-note">Nothing uploaded yet.</p>`}`;
  }
  L.innerHTML = `<div class="rb-ltabs">${[["el", "Elements"], ["tpl", "Templates"], ["up", "Uploads"]].map(([k, l]) => `<button type="button" data-ltab="${k}" class="${tab === k ? "on" : ""}">${l}</button>`).join("")}</div><div class="rb-lbody">${body}</div>`;
  if (tab === "el" && ST.lqFocus) { const i = $q("#rb-lq"); i.focus(); i.setSelectionRange(i.value.length, i.value.length); ST.lqFocus = false; }
}
const brandName = id => ((SMA.brands || []).find(b => b.id === id) || { name: "" }).name;

/* ----- right: properties ----- */
function renderRight() {
  const R = $q("#rb-right"); if (!R) return;
  const els = selEls();
  if (!els.length) return renderDocPanel(R);
  const tabs = [["content", "Content"], ["style", "Style"], ["layout", "Layout"], ["adv", "Advanced"]];
  const tab = tabs.some(t => t[0] === ST.etab) ? ST.etab : "content";
  const one = els.length === 1 ? els[0] : null;
  const head = one ? `<div class="rb-rh">${icon(one.type === "widget" ? WIDGETS[one.props.kind].ic : one.type === "text" ? "text" : one.type, 18)}<b>${esc(one.name || (one.type === "widget" ? WIDGETS[one.props.kind].label : one.type[0].toUpperCase() + one.type.slice(1)))}</b>${one.type === "widget" ? `<span class="rb-badge">Analytics</span>` : `<span class="rb-badge c">Content</span>`}</div>`
    : `<div class="rb-rh"><b>${els.length} elements selected</b></div>`;
  let body = "";
  if (tab === "content") body = one ? contentPanel(one) : `<p class="rb-note">Select a single element to edit its content. Style, Layout and Advanced apply to all selected elements.</p>`;
  if (tab === "style") body = stylePanel(els);
  if (tab === "layout") body = layoutPanel(els);
  if (tab === "adv") body = advPanel(els);
  R.innerHTML = `<div class="rb-rtabs">${tabs.map(([k, l]) => `<button type="button" data-etab="${k}" class="${tab === k ? "on" : ""}">${l}</button>`).join("")}</div>${head}<div class="rb-rbody">${body}</div>`;
}
function contentPanel(e) {
  const p = e.props;
  if (e.type === "text") {
    const lv = p.size >= 30 ? "h1" : p.size >= 22 ? "h2" : p.size >= 17 ? "h3" : p.size <= 11 ? "small" : "body";
    return `<div class="rb-grp"><button type="button" class="btn" data-act="edit">✎ Edit text on the page</button><p class="rb-note">Double-click text on the page to type. Fields like {{brand_name}} fill in automatically.</p></div>
      <div class="rb-grp"><button type="button" class="btn" data-act="clearfmt" title="Remove fonts, sizes, colours and highlights inside this text (for example from pasted text), so the settings below apply">Clear formatting</button></div>
      ${F("Insert field", `<select data-act="fieldsel"><option value="">Choose a field…</option>${FIELDS.map(([k, l]) => opt(k, l)).join("")}</select>`)}
      ${F("Heading level", inSel('data-act="hlevel"', [["h1", "Heading 1"], ["h2", "Heading 2"], ["h3", "Heading 3"], ["body", "Body text"], ["small", "Small text"]], lv))}
      <div class="rb-2">${F("Font", inSel(K("props.font"), [["", "Report font"], ...FONTS.map(f => [f, f])], p.font))}${F("Size", inNum(K("props.size"), p.size, { min: 6, max: 160 }))}</div>
      <div class="rb-2">${F("Weight", inSel(K("props.weight"), [[300, "Light"], [400, "Regular"], [500, "Medium"], [600, "Semibold"], [700, "Bold"], [800, "Extra bold"]], p.weight))}${F("Colour", inCol(K("props.color"), p.color))}</div>
      ${F("Alignment", `<div class="rb-seg">${[["left", "⟸"], ["center", "≡"], ["right", "⟹"], ["justify", "☰"]].map(([v, l]) => `<button type="button" data-setk="props.align" data-v="${v}" class="${p.align === v ? "on" : ""}" title="${v}">${l}</button>`).join("")}</div>`)}
      <div class="rb-2">${F("Line height", inNum(K("props.lh"), p.lh, { min: .8, max: 3, step: .05 }))}${F("Letter spacing", inNum(K("props.ls"), p.ls || 0, { min: -5, max: 20, step: .1 }))}</div>
      ${F("Vertical position", inSel(K("props.valign"), [["top", "Top"], ["middle", "Middle"], ["bottom", "Bottom"]], p.valign || "top"))}
      ${F("Lists & links", `<div class="rb-seg">${TB("fmtall:insertUnorderedList", "Bulleted list", "• List")}${TB("fmtall:insertOrderedList", "Numbered list", "1. List")}${TB("link", "Link", "🔗 Link")}</div>`, "Lists and links apply to the selected text while editing.")}`;
  }
  if (e.type === "image") {
    return `<div class="rb-grp"><div class="rb-imgprev">${p.src ? `<img src="${esc(p.src)}" alt="">` : `<span>No image yet</span>`}</div>
      <div class="rb-btnrow"><button type="button" class="btn primary" data-act="replace">${p.src ? "Replace image" : "Upload image"}</button>${SMA.brands.find(b => b.id === ST.doc.brand && b.logo) ? `<button type="button" class="btn" data-act="brandlogo">Brand logo</button>` : ""}</div></div>
      ${F("Image address", inTxt(K("props.src"), p.src, "https://… or upload"), "Uploads are stored with the report.")}
      ${F("Fit", `<div class="rb-seg">${[["cover", "Fill"], ["contain", "Fit"], ["fill", "Stretch"]].map(([v, l]) => `<button type="button" data-setk="props.fit" data-v="${v}" class="${p.fit === v ? "on" : ""}">${l}</button>`).join("")}</div>`)}
      ${F("Aspect ratio", inSel('data-act="ratio"', [["free", "Free"], ["1:1", "Square 1:1"], ["4:3", "4:3"], ["3:2", "3:2"], ["16:9", "16:9"], ["9:16", "9:16 (vertical)"], ["3:4", "3:4"]], p.ratio || "free"), "Locks resizing to this shape.")}
      <div class="rb-subh">Crop</div>${F("Zoom", inRange(K("props.zoom"), p.zoom || 1, 1, 3, .05))}${F("Horizontal focus", inRange(K("props.px"), p.px, 0, 100, 1))}${F("Vertical focus", inRange(K("props.py"), p.py, 0, 100, 1))}
      ${F("Alignment", `<div class="rb-seg">${[["0", "Left"], ["50", "Centre"], ["100", "Right"]].map(([v, l]) => `<button type="button" data-setk="props.px" data-v="${v}" class="${String(p.px) === v ? "on" : ""}">${l}</button>`).join("")}</div>`)}`;
  }
  if (e.type === "video") {
    const b = SMA.brands.find(x => x.id === ST.doc.brand);
    const vids = b ? Object.values(SMA.ytAll[b.id] || {}).flatMap(y => (y.uploads || []).map(u => [u.id, u.title])).slice(0, 40) : [];
    return `<div class="rb-btnrow"><button type="button" class="btn primary" data-act="upvideo">Upload video</button><button type="button" class="btn" data-act="upthumb">Upload thumbnail</button></div>
      ${vids.length ? F("Choose a YouTube video", `<select data-act="ytpick"><option value="">From ${esc(b.name)}'s channel…</option>${vids.map(([id, t]) => opt(id, t)).join("")}</select>`) : ""}
      ${F("Video link", inTxt(K("props.url"), p.url, "YouTube or any video page link"), "YouTube links get their thumbnail automatically. In the PDF the video becomes a clickable thumbnail.")}
      ${p.src ? `<p class="rb-note">Uploaded video plays in the preview. <button type="button" class="rb-mini" data-act="clearvideo">Remove upload</button></p>` : ""}
      ${F("Title", inTxt(K("props.title"), p.title))}${F("Description", `<textarea ${K("props.desc")} rows="3">${esc(p.desc || "")}</textarea>`)}
      ${inChk(K("props.showText"), p.showText, "Show title and description")}${inChk(K("props.play"), p.play, "Play button overlay")}`;
  }
  if (e.type === "shape") return `${F("Shape", inSel(K("props.shape"), SHAPES, p.shape))}
      <div class="rb-2">${F("Fill", inCol(K("props.fill"), p.fill))}${F("Outline", inCol(K("props.stroke"), p.stroke))}</div>
      ${F("Outline width", inNum(K("props.strokeW"), p.strokeW || 0, { min: 0, max: 30 }))}
      <p class="rb-note">Leave Fill empty for an outline only. Size and position are under Layout, opacity under Style, and a click-through link under Advanced.</p>`;
  if (e.type === "icon") return `${F("Icon", inSel(K("props.icon"), Object.entries(SOCIAL_ICONS).map(([k, I]) => [k, I.l]), p.icon))}
      ${F("Colours", inSel(K("props.mode"), [["brand", "Brand colours"], ["mono", "Single colour"], ["custom", "Custom colour"]], p.mode))}
      ${F("Background", inSel(K("props.bgShape"), [["none", "None"], ["circle", "Circle"], ["rounded", "Rounded square"], ["square", "Square"]], p.bgShape))}
      ${p.mode !== "brand" || p.bgShape !== "none" ? `<div class="rb-2">${p.mode === "custom" || (p.mode === "mono" && p.bgShape === "none") ? F("Icon colour", inCol(K("props.color"), p.color)) : F("Icon colour", inCol(K("props.fg"), p.fg))}${p.bgShape !== "none" ? F("Background colour", inCol(K("props.bgColor"), p.bgColor)) : ""}</div>` : ""}
      ${F("Label", inTxt(K("props.label"), p.label, "e.g. @arunachaltsm or the page name"), "Shown beside the icon. Fields like {{brand_name}} aren't filled here; type the handle.")}
      ${p.label ? `<div class="rb-2">${F("Label colour", inCol(K("props.labelColor"), p.labelColor))}${F("Label size", inNum(K("props.labelSize"), p.labelSize || 0, { min: 0, max: 80 }), "0 = automatic")}</div>` : ""}
      <p class="rb-note">Icons: Font Awesome Free (CC BY 4.0).</p>`;
  if (e.type === "divider") return `${F("Direction", inSel(K("props.dir"), [["h", "Horizontal"], ["v", "Vertical"]], p.dir))}<div class="rb-2">${F("Colour", inCol(K("props.color"), p.color))}${F("Thickness", inNum(K("props.thick"), p.thick, { min: 1, max: 30 }))}</div>${F("Line style", inSel(K("props.dash"), [["solid", "Solid"], ["dashed", "Dashed"], ["dotted", "Dotted"], ["double", "Double"]], p.dash))}`;
  if (e.type === "widget") return widgetPanel(e);
  return `<p class="rb-note">${e.type === "spacer" ? "Spacers keep room between elements and don't appear in the report." : "Use the Style tab for colour, border, corners and shadow. Elements placed inside a container move with it."}</p>`;
}
function widgetPanel(e) {
  const k = e.props.kind, c = e.props.cfg, W = WIDGETS[k], ck = p => K("props.cfg." + p);
  const listenOK = ["kpi", "line", "area", "bar"].includes(k);
  const metricOpts = Object.entries(METRICS).filter(([m, d]) => listenOK || !d.listen).filter(([m]) => k !== "bar" || c.mode === "daily" || !METRICS[m].listen).map(([m, d]) => [m, d.l]);
  const brandOpts = [["", "Report brand" + (ST.doc.brand ? ` (${brandName(ST.doc.brand)})` : "")], ...SMA.brands.map(b => [b.id, b.name])];
  const alerts = [["", "Brand's listening alert"], ...(S.alerts || []).filter(a => !a.virtual).map(a => [a.id, a.name + (a.brand ? " · " + a.brand : "")])];
  const per = c.period || { preset: "report" };
  const fld = {
    brand: F("Brand", inSel(ck("brand"), brandOpts, c.brand)),
    platform: F("Platform", inSel(ck("platform"), PLATFORM_OPTS, c.platform)),
    metric: F("Metric", inSel(ck("metric"), metricOpts, c.metric)),
    split: inChk(ck("split"), c.split, "One series per platform"),
    campaign: F("Campaign", inTxt(ck("campaign"), c.campaign, "#hashtag or keyword"), "Only posts containing this text count."),
    period: F("Period", inSel('data-act="wperiod"', [["report", "Report period"], ...PRESETS], per.preset)) + (per.preset === "custom" ? `<div class="rb-2">${F("From", `<input type="date" data-act="wfrom" value="${per.from || ""}">`)}${F("To", `<input type="date" data-act="wto" value="${per.to || ""}">`)}</div>` : ""),
    label: F("Label", inTxt(ck("label"), c.label, METRICS[c.metric] ? METRICS[c.metric].l : "")),
    override: F("Manual value", inTxt(ck("override"), c.override, "Leave empty for live data"), "Shown instead of the live number in this report only; analytics data isn't changed."),
    overrideChg: F("Manual change %", inNum(ck("overrideChg"), c.overrideChg, { step: .1 })),
    mode: F("Bars show", inSel(ck("mode"), [["platform", "Totals by platform"], ["daily", "Each day"]], c.mode)),
    manual: F("Manual data", `<textarea ${ck("manual")} rows="4" placeholder="Label, value&#10;Facebook, 1200">${esc(c.manual || "")}</textarea>`, "One 'Label, value' per line replaces the live data in this widget only."),
    metrics: `<div class="rb-f"><span>Columns</span><div class="rb-chks">${Object.entries(METRICS).filter(([, d]) => !d.listen).map(([m, d]) => `<label class="rb-chk"><input type="checkbox" data-act="tmetric" value="${m}" ${(c.metrics || []).includes(m) ? "checked" : ""}> ${esc(d.l)}</label>`).join("")}</div></div>`,
    alert: F("Listening alert", inSel(ck("alert"), alerts, c.alert)),
    lsec: F("Section", inSel(ck("lsec"), LR_KEYS, c.lsec || "mentions"), "The same section as Reports › Listening report, for this element's alert and period."),
    lplat: c.lsec === "inf" || c.lsec === "act" ? F("Source", inSel(ck("lplat"), PLATFORMS.map(x => [x, x]), c.lplat || "X")) : "",
    lhead: inChk(ck("lhead"), c.lhead !== false, "Show the section heading"),
    llimit: c.lsec === "topmentions" ? F("Mentions shown", inNum(ck("limit"), c.limit || 10, { min: 1, max: 10 })) : "",
    net: F("Network", inSel(ck("net"), CNET, c.net)),
    group: F("Competitor group", inSel(ck("group"), [["all", "All competitors"], ["national", "Domestic"], ["international", "International"]], c.group)),
    basis: F("Based on", inSel(ck("basis"), [["followers", "Followers (competitor data)"], ["mentions", "Mentions (listening)"]], c.basis)),
    sort: F("Rank by", inSel(ck("sort"), [["eng", "Engagements"], ["reach", "Reach / views"], ["date", "Newest"]], c.sort)),
    msort: F("Rank by", inSel(ck("sort"), [["reach", "Reach"], ["date", "Newest"]], c.sort)),
    limit: F("How many", inNum(ck("limit"), c.limit, { min: 1, max: 30 })),
    tone: F("Sentiment", inSel(ck("tone"), [["all", "All"], ["pos", "Positive"], ["neu", "Neutral"], ["neg", "Negative"]], c.tone)),
    source: F("Hashtags from", inSel(ck("source"), [["listening", "Listening mentions"], ["posts", "Brand's own posts"]], c.source)),
    style: F("Show as", inSel(ck("style"), [["cloud", "Tag cloud"], ["bars", "Bar chart"]], c.style)),
    paidf: F("Posts", inSel(ck("paid"), [["all", "All posts"], ["organic", "Organic only"], ["paid", "Promoted only"]], c.paid), "Promoted posts are tagged in the Content Calendar."),
    layout: F("Layout", inSel(ck("layout"), [["cards", "Cards with images"], ["table", "Table"]], c.layout)),
    cols: c.layout === "table" ? "" : F("Cards per row", inSel(ck("cols"), [[1, "1"], [2, "2"], [3, "3"], [4, "4"], [5, "5"]], c.cols)),
    lsort: F("Order", inSel(ck("sort"), [["date_asc", "Date (oldest first)"], ["date_desc", "Date (newest first)"], ["eng", "Most engagements"], ["reach", "Most reach / views"]], c.sort)),
    offset: F("Start from post no.", inNum(ck("offset"), (+c.offset || 0) + 0, { min: 0, max: 2000 }), "0 = the first post. Follow-on pages set this for you."),
    combine: inChk(ck("combine"), c.combine, "Combine the same post shared on several platforms"),
    net3: F("Network", inSel(ck("net"), [["fb", "Facebook"], ["ig", "Instagram"], ["x", "X"]], c.net), "Posts made in the report's month (the month of the period's last day)."),
    cmetric: F("Compare by", inSel(ck("cmetric"), CPM, c.cmetric)),
    cstyle: F("Show as", inSel(ck("cstyle"), [["bars", "Bar chart"], ["table", "Table"]], c.cstyle)),
    cby: F("Group posts by", inSel(ck("cby"), (k === "contentmix" ? [["auto", "Categories if set, else format"]] : []).concat([["format", "Format (video, photo, carousel…)"], ["category", "Content categories"]]), c.cby || (k === "contentmix" ? "auto" : "format")), "Content categories are set per brand in Brand › Settings › Report."),
    anet: F("Platform", inSel(ck("net"), AUD_NETS, AUD_NETS.some(x => x[0] === c.net) ? c.net : "instagram"), "Facebook & Instagram: followers. YouTube: viewers (last 90 days)."),
    ashow: F("Show", inSel(ck("ashow"), [["all", "Age & gender, cities and countries"], ["age", "Age & gender"], ["places", "Cities and countries"], ["cities", "Top cities"], ["countries", "Top countries"]], c.ashow || "all")),
    aman: (() => { const b = brandOf(ST.doc, c); if (!b) return ""; const net = AUD_NETS.some(x => x[0] === c.net) ? c.net : "instagram", Pp = rbPeriod(ST.doc, c.period);
      const mon = (Pp.allDays[Pp.allDays.length - 1] || localDay(new Date())).slice(0, 7), Au = audienceOf(b, net, mon), man = ((((SMA.extra[b.id] || {}).audience_manual || {})[net]) || {})[mon] || {};
      const miss = ["age", "cities", "countries"].filter(k => Au.src[k] !== "auto"), monName = new Date(mon + "-15").toLocaleDateString("en-IN", { month: "long", year: "numeric" });
      const ages = AUD_AGES.slice(1), num = (k, i) => { const v = (man.age || {})[k]; return v ? v[i] : ""; }, lines = k => (man[k] || []).map(r => r[0] + ", " + r[1]).join("\n");
      return `<div class="rb-subh">Type in the audience (${esc(monName)})</div>${!miss.length ? `<p class="rb-note">All of it came automatically.</p>` : `
        ${miss.includes("age") ? `<div class="rb-f"><span>Age & gender (% of ${net === "youtube" ? "viewers" : "followers"}, men / women)</span><div style="display:grid;grid-template-columns:auto 1fr 1fr;gap:4px 6px;align-items:center">${ages.map(a => `<span style="font-size:12px">${a}</span><input type="text" inputmode="decimal" data-aud-age="${a}|0" value="${num(a, 0)}" placeholder="Men %"><input type="text" inputmode="decimal" data-aud-age="${a}|1" value="${num(a, 1)}" placeholder="Women %">`).join("")}</div></div>` : ""}
        ${miss.includes("cities") ? F("Top towns/cities (one per line: name, %)", `<textarea data-aud="cities" rows="4" placeholder="Itanagar, Arunachal Pradesh, 10.2">${esc(lines("cities"))}</textarea>`) : ""}
        ${miss.includes("countries") ? F("Top countries (one per line: name, %)", `<textarea data-aud="countries" rows="4" placeholder="India, 93.2">${esc(lines("countries"))}</textarea>`) : ""}
        <div class="rb-btnrow"><button type="button" class="btn primary" data-act="aud:save">Save for ${esc(brandName(b.id))}</button>${Object.keys(man).length ? `<button type="button" class="btn" data-act="aud:clear">Remove typed</button>` : ""}</div>
        <p class="rb-note" style="margin-top:4px">Copy the figures from ${net === "youtube" ? "YouTube Studio" : "Meta Business Suite › Insights › Audience"}. Only parts the platform doesn't give are typed; they're kept for the brand and month, so the report deck and group report use them too. Automatic data always wins.</p>`}`; })(),
    fnet: F("Network", inSel(ck("net"), FOLLOW_NETS, FOLLOW_NETS.some(x => x[0] === c.net) ? c.net : "facebook")),
    fmonths: F("Months", inSel(ck("months"), [2, 3, 4, 6, 12].map(m => [m, m === 2 ? "Reporting month vs previous month" : m + " months"]), String(c.months || 2)), "Followers at the end of each month, up to the report's month (to date for the current month)."),
    fmanual: (() => { const b = brandOf(ST.doc, c); if (!b) return ""; const net = FOLLOW_NETS.some(x => x[0] === c.net) ? c.net : "facebook";
      const Pp = rbPeriod(ST.doc, c.period), Fm = followCmp(b, net, Pp.allDays[Pp.allDays.length - 1] || localDay(new Date()), clamp(+c.months || 2, 2, 12));
      const miss = Fm.pts.filter(p => p.auto == null);
      return `<div class="rb-subh">Manual counts</div>${Fm.pts.map(p => `<div class="rb-f"><span>${esc(p.label)}${p.cur ? "" : " · end of month"}</span>${p.auto != null
        ? `<div class="rb-note" style="margin:0">${Math.round(p.auto).toLocaleString("en-US")} <i>(automatic)</i></div>`
        : `<input type="text" inputmode="numeric" data-fman="${net}|${p.mk}" value="${p.manual ? Math.round(p.v) : ""}" placeholder="Followers on ${esc(ordDate(p.day))}">`}</div>`).join("")}
        <p class="rb-note" style="margin-top:4px">${miss.length ? "Only months without an automatic count can be typed. They're saved for the brand, so the report deck and the group report use them too; an automatic count always replaces them." : "All counts came automatically."}</p>`; })(),
    tnets: `<div class="rb-f"><span>Platforms</span><div class="rb-chks">${FOLLOW_NETS.map(([k, nl]) => `<label class="rb-chk"><input type="checkbox" data-act="tnet" value="${k}" ${(c.nets || []).includes(k) ? "checked" : ""}> ${esc(nl)}</label>`).join("")}</div><em>None ticked = every platform with follower counts.</em></div>`,
    tmonths: F("Months", inSel(ck("months"), [1, 2, 3, 4, 6, 12].map(m => [m, m === 1 ? "Reporting month only" : m === 2 ? "Reporting month and the month before" : m + " months"]), String(c.months || 2)), "Followers at the end of each month, up to the report's month (to date for the current month). % growth is on the month before."),
    tnum: F("Numbers", inSel(ck("tnum"), [["intl", "2,143,080"], ["in", "21,43,080"], ["plain", "2143080"], ["compact", "2.1M"]], c.tnum || "intl")),
    thc1: F("Platform header colour", inCol(ck("thc1"), c.thc1 || "#000000")),
    thc2: F("Column header colour", inCol(ck("thc2"), c.thc2 || "#4285F4")),
    tmanual: (() => { const b = brandOf(ST.doc, c); if (!b) return ""; const Pp = rbPeriod(ST.doc, c.period), end = Pp.allDays[Pp.allDays.length - 1] || localDay(new Date()), n = clamp(+c.months || 2, 1, 12);
      const nets = followtblNets(b, c, end, n); if (!nets.length) return "";
      const blocks = nets.map(([k, nl]) => { const Fm = followCmp(b, k, end, n + 1), miss = Fm.pts.filter(p => p.auto == null);
        return miss.length ? `<div class="rb-subh">${esc(nl)}</div>${miss.map(p => `<div class="rb-f"><span>${esc(p.label)}${p.cur ? "" : " · end of month"}</span><input type="text" inputmode="numeric" data-fman="${k}|${p.mk}" value="${p.manual ? Math.round(p.v) : ""}" placeholder="${k === "youtube" ? "Subscribers" : "Followers"} on ${esc(ordDate(p.day))}"></div>`).join("")}` : ""; }).join("");
      return `<div class="rb-subh">Missing counts</div>${blocks || `<p class="rb-note">All counts came automatically.</p>`}${blocks ? `<p class="rb-note" style="margin-top:4px">Only months without an automatic count can be typed (the first one is the month before the table, for its % growth). They're saved for the brand and used everywhere; an automatic count always replaces them.</p>` : ""}`; })(),
    flayout: F("Show", inSel(ck("flayout"), [["side", "Sentence and bars"], ["chart", "Bars only"], ["text", "Sentence only"]], c.flayout || "side")),
    fcolor: F("Bar colour", inCol(ck("fcolor"), c.fcolor), "Empty = the report's accent colour"),
    fzero: inChk(ck("fzero"), c.fzero, "Start bars at zero (otherwise small changes are made visible)"),
    pnet: F("Page", inSel(ck("net"), PAGE_NETS, PAGE_NETS.some(x => x[0] === c.net) ? c.net : "facebook"), "The page as it is now: picture, cover, name, followers and intro from the latest sync."),
    pparts: `<div class="rb-chks">${inChk(ck("pcover"), c.pcover !== false, "Cover image")}${inChk(ck("pstats"), c.pstats !== false, "Followers")}${inChk(ck("pbio"), c.pbio !== false, "Intro / bio")}${inChk(ck("pmeta"), c.pmeta !== false, "Category & website")}</div>`,
    pimgs: `<div class="rb-btnrow"><button type="button" class="btn" data-act="pc:live">↻ Refresh from the live page</button></div><p class="rb-note" style="margin-top:4px">Also refreshed by every sync. Facebook, Instagram and YouTube come from the connected accounts; X from one Apify profile lookup.</p>
      <div class="rb-subh">Replace (optional)</div><div class="rb-btnrow"><button type="button" class="btn" data-act="pc:cover">${c.coverImg ? "Change" : "Upload"} cover</button><button type="button" class="btn" data-act="pc:pic">${c.picImg ? "Change" : "Upload"} picture</button>${c.coverImg || c.picImg ? `<button type="button" class="btn" data-act="pc:reset">Use the page's own</button>` : ""}</div>
      ${F("Intro text", `<textarea ${ck("bioText")} rows="2" placeholder="Leave empty to use the page's own intro">${esc(c.bioText || "")}</textarea>`)}`,
    xshow: F("Show", inSel(ck("xshow"), [["all", "Everything (figures, views per day, top posts)"], ["followers", "Total followers"], ["posts", "Posts"], ["views", "Views per day"], ["engagement", "Engagement"], ["er", "Engagement rate"], ["kpis", "All figures"], ["top", "Top posts"], ["chart", "Views per day (chart only)"]], c.xshow || "all"), "Only the brand's own X posts: no reposts or mentions.")
  };
  Object.assign(fld, paidFieldHTML(c, ck, k));
  const more = k === "postlist" ? (() => { const n = postList(ST.doc, c).length, from = (+c.offset || 0) + (+c.limit || 9); return n > from ? `<div class="rb-box"><b>${n - from} more post${n - from === 1 ? "" : "s"}</b> in this period don't fit here.<button type="button" class="btn primary" data-act="postpages">Add pages for the rest</button><span class="rb-note">Adds pages after this one with the same layout, continuing the list.</span></div>` : `<p class="rb-note">All ${n} post${n === 1 ? "" : "s"} in this period are shown${(+c.offset || 0) ? " (with the earlier pages)" : ""}.</p>`; })() : "";
  return `${more}<div class="rb-grp">${F("Title", inTxt(ck("title"), c.title, W.label))}${k !== "kpi" ? inChk(ck("showTitle"), c.showTitle, "Show title") : ""}</div>
    <div class="rb-subh">Data</div>${widgetFields(k).filter(f => !(f === "platform" && k === "hashtags" && c.source !== "posts")).map(f => fld[f] || "").join("")}
    <p class="rb-note">Comparison: ${ST.doc.compare === "none" ? "off" : ST.doc.compare === "year" ? "same period last year" : "previous period"} (change it under Report settings). Data updates automatically when the period or filters change.</p>`;
}
function stylePanel(els) {
  const e = els[0], s = e.style;
  return `${F("Background", inCol(K("style.bg"), s.bg))}
    <div class="rb-2">${F("Border width", inNum(K("style.borderW"), s.borderW, { min: 0, max: 20 }))}${F("Border style", inSel(K("style.borderS"), [["solid", "Solid"], ["dashed", "Dashed"], ["dotted", "Dotted"]], s.borderS))}</div>
    ${F("Border colour", inCol(K("style.borderC"), s.borderC))}
    <div class="rb-2">${F("Corner radius", inNum(K("style.radius"), s.radius, { min: 0, max: 999 }))}${F("Padding", inNum(K("style.pad"), s.pad, { min: 0, max: 80 }))}</div>
    ${inChk(K("style.shadow"), s.shadow, "Shadow")}
    ${F("Opacity", inRange(K("opacity"), e.opacity ?? 1, 0, 1, .05))}`;
}
function layoutPanel(els) {
  const e = els[0], one = els.length === 1;
  const al = [["l", "Left"], ["c", "Centre"], ["r", "Right"], ["t", "Top"], ["m", "Middle"], ["b", "Bottom"]];
  return `${one ? `<div class="rb-2">${F("X", inNum(K("x"), e.x))}${F("Y", inNum(K("y"), e.y))}</div><div class="rb-2">${F("Width", inNum(K("w"), e.w, { min: 8 }))}${F("Height", inNum(K("h"), e.h, { min: 6 }))}</div>` : ""}
    <div class="rb-subh">Rotation</div><div class="rb-2">${F("Angle (°)", inNum(K("rot"), one ? rotOf(e) : (els.every(x => rotOf(x) === rotOf(e)) ? rotOf(e) : ""), { min: -360, max: 360 }))}<div class="rb-seg" style="align-self:end"><button type="button" data-act="rotm90" title="Rotate 90° anticlockwise">⟲ 90°</button><button type="button" data-act="rot90" title="Rotate 90° clockwise">⟳ 90°</button><button type="button" data-act="rot0" title="Straighten">0°</button></div></div>
    <div class="rb-subh">Flip</div><div class="rb-seg"><button type="button" data-act="flipH" aria-pressed="${!!e.flipH}" title="Mirror left to right">⇋ Horizontal${e.flipH ? " ✓" : ""}</button><button type="button" data-act="flipV" aria-pressed="${!!e.flipV}" title="Mirror top to bottom">⇵ Vertical${e.flipV ? " ✓" : ""}</button></div>
    <div class="rb-subh">${one ? "Align on page" : "Align selection"}</div><div class="rb-seg wrap">${al.map(([k, l]) => `<button type="button" data-align="${k}">${l}</button>`).join("")}</div>
    ${!one ? `<div class="rb-seg wrap" style="margin-top:6px"><button type="button" data-align="dh">Distribute horizontally</button><button type="button" data-align="dv">Distribute vertically</button></div>` : ""}
    <div class="rb-subh">Layer</div><div class="rb-seg wrap"><button type="button" data-layer="top">To front</button><button type="button" data-layer="up">Forward</button><button type="button" data-layer="down">Backward</button><button type="button" data-layer="bottom">To back</button></div>
    ${ST.doc.pages.length > 1 ? `<div class="rb-subh">Other pages</div>${F("Page", `<select id="rb-mvpage">${ST.doc.pages.map((p, i) => i === ST.page ? "" : opt(i, (i + 1) + ". " + p.name)).join("")}</select>`)}<div class="rb-btnrow"><button type="button" class="btn" data-act="mvpage">Move there</button><button type="button" class="btn" data-act="cppage">Copy there</button></div>` : ""}`;
}
function advPanel(els) {
  const e = els[0], one = els.length === 1;
  return `${one ? F("Name", inTxt(K("name"), e.name, "Shown in the properties panel")) : ""}
    ${inChk('data-act="lockchk"', els.every(x => x.locked), "Locked (can't be moved, resized or deleted)")}
    ${inChk('data-act="hidechk"', els.every(x => x.hidden), "Hidden (kept in the editor, left out of the report)")}
    ${one ? F("Link", inTxt(K("link"), e.link, "https://…"), "Clickable in the preview and the PDF.") : ""}
    <div class="rb-subh">Group</div><div class="rb-btnrow">${els.length > 1 ? `<button type="button" class="btn" data-act="group">Group</button>` : ""}${els.some(x => x.group) ? `<button type="button" class="btn" data-act="ungroup">Ungroup</button>` : ""}</div>
    <div class="rb-btnrow" style="margin-top:14px"><button type="button" class="btn" data-act="dup">Duplicate</button><button type="button" class="btn" data-act="copy">Copy</button><button type="button" class="btn danger" data-act="del">Delete</button></div>
    ${one ? `<p class="rb-note">Element ID ${e.id}</p>` : ""}`;
}
/* header / footer controls. A(key) gives the input's binding attribute; logo buttons use data-act="<pre>:up|:clear|2:up|2:clear" */
function hfHeaderFields(H, A, pre) {
  const lg = (k, label, def, defLabel) => `<div class="rb-f"><span>${label}</span><div class="rb-hlrow">${H[k] ? `<img src="${esc(H[k])}" alt="">` : `<span class="rb-note" style="margin:0">${defLabel}</span>`}
      <button type="button" class="btn" data-act="${pre}${k === "logo2" ? "2" : ""}:up">${H[k] ? "Replace" : "Upload logo"}</button>${H[k] ? `<button type="button" class="btn" data-act="${pre}${k === "logo2" ? "2" : ""}:clear">Use ${def}</button>` : ""}</div></div>`;
  return `${inChk(A("enabled"), H.enabled, "Show a header")}
    <div class="rb-2">${F("Height", inNum(A("height"), H.height, { min: 24, max: 240 }))}${F("Text colour", inCol(A("color"), H.color))}</div>
    ${F("Background", inCol(A("bg"), H.bg))}
    <div class="rb-subh">Logos</div>
    <div class="rb-chks">${inChk(A("clientLogo"), H.clientLogo, "Left logo")}${inChk(A("agencyLogo"), H.agencyLogo, "Right logo")}</div>
    ${lg("logo", "Left logo", "the brand logo", "Brand logo from the brand's Settings")}
    ${lg("logo2", "Right logo", "the agency logo", "Agency (Stark) logo")}
    ${F("Logo height", inNum(A("logoH"), H.logoH || 0, { min: 0, max: 200 }), "0 = automatic (fits the header)")}
    <div class="rb-subh">Text</div>
    <div class="rb-chks">${inChk(A("title"), H.title, "Report title")}${inChk(A("brand"), H.brand, "Brand name")}</div>
    ${F("Custom text", inTxt(A("text"), H.text, "e.g. Confidential · {{reporting_period}}"))}
    ${F("First page", inSel(A("firstPage"), [["same", "Same as other pages"], ["hide", "No header"], ["custom", "Different first-page header"]], H.firstPage))}
    ${H.firstPage === "custom" ? `<div class="rb-box">${F("First-page text", inTxt(A("first.text"), (H.first || {}).text, ""))}<div class="rb-2">${F("Height", inNum(A("first.height"), (H.first || {}).height || H.height, { min: 24, max: 400 }))}${F("Background", inCol(A("first.bg"), (H.first || {}).bg || H.bg))}</div></div>` : ""}`;
}
function hfFooterFields(Fo, A, pre) {
  return `${inChk(A("enabled"), Fo.enabled, "Show a footer")}
    <div class="rb-2">${F("Height", inNum(A("height"), Fo.height, { min: 20, max: 160 }))}${F("Text colour", inCol(A("color"), Fo.color))}</div>
    ${F("Background", inCol(A("bg"), Fo.bg))}
    <div class="rb-subh">Logo</div>
    <div class="rb-f"><span>Footer logo</span><div class="rb-hlrow">${Fo.logo ? `<img src="${esc(Fo.logo)}" alt="">` : `<span class="rb-note" style="margin:0">No logo</span>`}
      <button type="button" class="btn" data-act="${pre}:up">${Fo.logo ? "Replace" : "Upload logo"}</button><button type="button" class="btn" data-act="${pre}:brand">Use brand logo</button>${Fo.logo ? `<button type="button" class="btn" data-act="${pre}:clear">Remove</button>` : ""}</div></div>
    ${Fo.logo ? `<div class="rb-2">${F("Position", inSel(A("logoPos"), [["left", "Left"], ["center", "Centre"], ["right", "Right"]], Fo.logoPos || "left"))}${F("Logo height", inNum(A("logoH"), Fo.logoH || 0, { min: 0, max: 150 }), "0 = automatic")}</div>` : ""}
    <div class="rb-subh">Text</div>
    <div class="rb-chks">${inChk(A("pageNumber"), Fo.pageNumber, "Page number")}${inChk(A("total"), Fo.total, "Total pages")}${inChk(A("agency"), Fo.agency, "Agency name")}${inChk(A("website"), Fo.website, "Website")}${inChk(A("copyright"), Fo.copyright, "Copyright")}</div>
    ${F("Custom text", inTxt(A("text"), Fo.text, ""))}
    ${F("First page", inSel(A("firstPage"), [["same", "Same as other pages"], ["hide", "No footer"]], Fo.firstPage))}`;
}
async function pickLogo() {
  return new Promise((ok, bad) => pickFile("image", async f => { try { toast("Uploading logo…", 60000); const blob = await shrinkImage(f); const url = await uploadAsset(blob, blob.type || f.type); toast("Logo uploaded"); ok(url); } catch (e) { toast(e.message, 6000, true); bad(e); } }));
}
function renderDocPanel(R) {
  const tabs = [["page", "Page"], ["header", "Header"], ["footer", "Footer"], ["report", "Report"]];
  if (ST.rtab === "hf") ST.rtab = "header";
  const tab = tabs.some(t => t[0] === ST.rtab) ? ST.rtab : "page";
  const doc = ST.doc, pg = curPage();
  let body = "";
  if (tab === "page") body = `${F("Page name", inTxt(PG("name"), pg.name))}
    ${F("Background colour", inCol(PG("bg"), pg.bg))}
    ${F("Background image", `<div class="rb-btnrow"><button type="button" class="btn" data-act="pgbg">${pg.bgImage ? "Replace" : "Upload"}</button>${pg.bgImage ? `<button type="button" class="btn" data-act="pgbgclear">Remove</button>` : ""}</div>`)}
    ${F("Orientation", inSel(PG("orientation"), [["", "Report default (" + doc.page.orientation + ")"], ["portrait", "Portrait"], ["landscape", "Landscape"]], pg.orientation))}
    <div class="rb-2">${F("Header", inSel(PG("header"), [["inherit", "Report setting"], ["show", "Show"], ["hide", "Hide"]], pg.header))}${F("Footer", inSel(PG("footer"), [["inherit", "Report setting"], ["show", "Show"], ["hide", "Hide"]], pg.footer))}</div>
    ${F("Header text on this page", inTxt(PG("headerText"), pg.headerText, "Uses the report header text"))}
    <div class="rb-btnrow"><button type="button" class="btn" data-act="duppage">Duplicate page</button><button type="button" class="btn danger" data-act="delpage">Delete page</button></div>
    <p class="rb-note">Tip: click an empty spot and drag to select several elements; Shift-click adds to the selection.</p>`;
  const pagesBox = kind => `<div class="rb-subh">Apply to pages</div><div class="rb-pagechk">${doc.pages.map((p, i) => `<label class="rb-chk"><input type="checkbox" data-hfpage="${i}" data-hfkind="${kind}" ${showHF(doc, i, kind) ? "checked" : ""}> ${i + 1}. ${esc(p.name)}</label>`).join("")}</div>
      <div class="rb-btnrow"><button type="button" class="btn" data-act="hfall:${kind}">All pages follow the report setting</button></div><p class="rb-note">Ticks choose which pages show the ${kind}. Each page can also override it in its Page settings.</p>`;
  const brandBox = kind => { const bid = doc.brand, bn = brandName(bid), st = BSTYLE[bid] || {}, has = !!st[kind];
    return `<div class="rb-subh">${bid ? esc(bn) + "'s " + kind : "Brand " + kind}</div>${bid ? `<div class="rb-box">
      <p class="rb-note" style="margin:0 0 8px">${has ? `${esc(bn)} has a saved ${kind}${st[kind + "_at"] ? ` (saved ${esc(relAgo(st[kind + "_at"]))}${st[kind + "_by"] ? " by " + esc(st[kind + "_by"]) : ""})` : ""}. New ${esc(bn)} reports start with it, and switching a report to ${esc(bn)} applies it.` : `Save this ${kind} for ${esc(bn)}: every new ${esc(bn)} report then starts with it. Each brand can have its own.`}</p>
      <div class="rb-btnrow"><button type="button" class="btn primary" data-act="bsave:${kind}">${has ? "Update" : "Save as"} ${esc(bn)}'s ${kind}</button>${has ? `<button type="button" class="btn" data-act="bload:${kind}">Use saved ${kind}</button><button type="button" class="btn danger" data-act="bdel:${kind}">Remove saved</button>` : ""}</div></div>` : `<p class="rb-note">Choose the report's brand in the top bar to save a ${kind} for that brand.</p>`}`; };
  if (tab === "header") body = hfHeaderFields(doc.header, k => D("header." + k), "hl") + brandBox("header") + pagesBox("header");
  if (tab === "footer") body = hfFooterFields(doc.footer, k => D("footer." + k), "fl") + `<p class="rb-note">Agency name, website and copyright wording are set in the Report tab.</p>` + brandBox("footer") + pagesBox("footer");
  if (tab === "report") body = `${F("Report name", inTxt(D("name"), doc.name))}${F("Client name", inTxt(D("client"), doc.client))}
    ${F("Agency name", inTxt(D("agency"), doc.agency))}${F("Website", inTxt(D("website"), doc.website))}${F("Copyright", inTxt(D("copyright"), doc.copyright))}
    <div class="rb-2">${F("Font", inSel(D("theme.font"), FONTS.map(f => [f, f]), doc.theme.font))}${F("Accent colour", inCol(D("theme.accent"), doc.theme.accent))}</div>
    ${F("Comparison", inSel(D("compare"), [["prev", "Previous period"], ["year", "Same period last year"], ["none", "No comparison"]], doc.compare))}
    ${inChk(D("excludePaid"), doc.excludePaid, "Leave out promoted posts")}<p class="rb-note" style="margin-top:-4px">Removes posts tagged as promoted (Content Calendar) from post lists, top posts and post counts. Page-level totals reported by the platforms can't be split and still include paid activity.</p>
    <div class="rb-2">${F("Page size", inSel(D("page.size"), [["A4", "A4"], ["A3", "A3"], ["Letter", "Letter"], ["Custom", "Custom"]], doc.page.size))}${F("Orientation", inSel(D("page.orientation"), [["portrait", "Portrait"], ["landscape", "Landscape"]], doc.page.orientation))}</div>
    ${doc.page.size === "Custom" ? `<div class="rb-2">${F("Width (mm)", inNum(D("page.w"), doc.page.w, { min: 50, max: 1200 }))}${F("Height (mm)", inNum(D("page.h"), doc.page.h, { min: 50, max: 1200 }))}</div>` : ""}
    <div class="rb-subh">Editor</div><div class="rb-chks">${inChk('data-act="snapchk"', ST.snap, "Snap to guides and grid")}${inChk('data-act="gridchk"', ST.showGrid, "Show grid")}</div>
    ${F("Grid size", inNum('data-act="gridsize"', ST.grid, { min: 0, max: 64 }))}`;
  R.innerHTML = `<div class="rb-rtabs">${tabs.map(([k, l]) => `<button type="button" data-rtab="${k}" class="${tab === k ? "on" : ""}">${l}</button>`).join("")}</div><div class="rb-rbody">${body}</div>`;
}

/* ----- top bar ----- */
function renderTop() {
  const T0 = $q("#rb-top"); if (!T0) return;
  const doc = ST.doc, P = rbPeriod(doc), pr = doc.period || {};
  T0.innerHTML = `<a class="rb-back" href="${isPaidDoc(ST.doc) ? "#builder-paid" : "#builder"}" title="All reports">←</a>
    <input class="rb-name" id="rb-name" value="${esc(doc.name)}" aria-label="Report name">${doc.kind === "template" ? `<span class="rb-badge">Template</span>` : ""}
    <select id="rb-brand" aria-label="Brand / client"><option value="">Choose brand…</option>${SMA.brands.map(b => opt(b.id, b.name, doc.brand)).join("")}</select>
    <span class="rb-range"><select id="rb-preset" aria-label="Reporting period">${PRESETS.map(([k, l]) => { const [a, z] = k === "custom" ? [pr.from || P.from, pr.to || P.to] : presetRange(k); const sel = (pr.preset || "last_month") === k;
        return `<option value="${k}" ${sel ? "selected" : ""}>${esc(l)}${k === "custom" && !sel ? "…" : " · " + esc(spanLabel(a, z))}</option>`; }).join("")}</select>
      ${pr.preset === "custom" ? `<input type="date" id="rb-from" value="${pr.from || P.from}" aria-label="From"><input type="date" id="rb-to" value="${pr.to || P.to}" aria-label="To"><button type="button" class="btn primary" id="rb-rapply" data-act="rapply" style="padding:6px 12px">Apply</button>` : ""}</span>
    <span class="spacer"></span>
    <span class="rb-iconbtns">${TB("undo", "Undo (Ctrl+Z)", "↶", ST.hist.length < 2 ? "disabled" : "")}${TB("redo", "Redo (Ctrl+Y)", "↷", ST.fut.length ? "" : "disabled")}</span>
    <span class="rb-zoom">${TB("zout", "Zoom out", "−")}<select id="rb-zoomsel" aria-label="Zoom">${[[.5, "50%"], [.75, "75%"], [1, "100%"], [1.25, "125%"], [1.5, "150%"], [2, "200%"], ["fit", "Fit"]].map(([v, l]) => `<option value="${v}" ${v === ST.zoom || (v === "fit" && ST.fit) ? "selected" : ""}>${l}</option>`).join("")}${![.5, .75, 1, 1.25, 1.5, 2].includes(ST.zoom) && !ST.fit ? `<option selected>${Math.round(ST.zoom * 100)}%</option>` : ""}</select>${TB("zin", "Zoom in", "+")}</span>
    <span class="rb-iconbtns">${TB("prev:desktop", "Desktop preview", "🖥")}${TB("prev:mobile", "Mobile preview", "📱")}</span>
    <button type="button" class="btn" data-act="save">Save Draft</button><button type="button" class="btn" data-act="savetpl">Save as Template</button>
    <span class="rb-gen"><button type="button" class="btn primary" data-act="generate">Generate Report</button><button type="button" class="btn primary rb-caret" data-act="genmenu" aria-label="More export options">▾</button>
      <div class="rb-menu" id="rb-genmenu" hidden><button type="button" data-act="exp:pdf">Download PDF</button><button type="button" data-act="exp:pptx">Download PPTX</button><button type="button" data-act="exp:png">Download PNG (all pages)</button><button type="button" data-act="exp:jpg">Download JPG (all pages)</button></div></span>`;
  const st = $q("#rb-status"); if (st) st.innerHTML = saveStatus();
}
function saveStatus() { return ST.saving ? "Saving…" : ST.saveErr ? `<span class="neg-c">Not saved: ${esc(ST.saveErr)}</span>` : ST.dirty ? "Unsaved changes" : ST.savedAt ? "Saved " + new Date(ST.savedAt).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }) : ""; }
function renderAll() { renderTop(); renderLeft(); renderNav(); renderStage(); renderRight(); }

/* ===== Saving, preview and exports (PDF / PPTX / PNG / JPG) ===== */
let saveTimer = null;
function scheduleAutosave() { const s = $q("#rb-status"); if (s) s.innerHTML = saveStatus(); clearTimeout(saveTimer); if (ST && ST.rid) saveTimer = setTimeout(() => saveDoc(), 4000); }
async function putDoc(rid, doc) {
  const r = await fetch(`api/upload/rb/reports/${rid}`, { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(doc) });
  const j = await r.json().catch(() => ({}));
  if (r.status === 401) { AUTH = null; go("login"); throw new Error("Please log in again."); }
  if (r.status === 413) throw new Error("The server doesn't accept large saves yet; it updates itself within about 10 minutes.");
  if (!r.ok) throw new Error(j.error || "Server error " + r.status);
  return j;
}
async function saveDoc(force) {
  if (!ST || (!ST.dirty && !force && ST.rid)) return true;
  clearTimeout(saveTimer);
  if (ST.saving) { ST.saveAgain = true; return true; }
  ST.saving = true; ST.saveErr = ""; const st = $q("#rb-status"); if (st) st.innerHTML = saveStatus();
  const snap = snapshot();
  try {
    const j = await putDoc(ST.rid || "new", ST.doc);
    if (!ST.rid) { ST.rid = j.id; ST.doc.id = j.id; history.replaceState(null, "", "#builder-" + j.id); }
    ST.savedAt = Date.now(); if (snapshot() === snap) ST.dirty = false;
    LIST.items = null;
    return true;
  } catch (e) { ST.saveErr = e.message; return false; }
  finally { ST.saving = false; const s2 = $q("#rb-status"); if (s2) s2.innerHTML = saveStatus(); if (ST.saveAgain) { ST.saveAgain = false; scheduleAutosave(); } }
}
async function saveAsTemplate() {
  const name = prompt("Template name", ST.doc.name.replace(/ - .*$/, "") + " template"); if (!name) return;
  const forBrand = ST.doc.brand && confirm(`Make this a template for ${brandName(ST.doc.brand)} only?\n\nOK: only for this brand · Cancel: for every brand`);
  const t = clone(ST.doc); delete t.id; t.kind = "template"; t.name = name.slice(0, 120); t.template_for = forBrand ? ST.doc.brand : "";
  try { await putDoc("new", t); LIST.items = null; toast("Template saved: " + name); await loadList(); renderLeft(); } catch (e) { toast(e.message, 6000, true); }
}

/* ----- off-screen rendering of pages for preview and export ----- */
async function imagesReady(root) {
  await Promise.all([...root.querySelectorAll("img")].map(im => im.complete ? 0 : new Promise(r => { im.addEventListener("load", r, { once: true }); im.addEventListener("error", r, { once: true }); setTimeout(r, 10000); })));
  try { await document.fonts.ready; } catch (e) {}
}
function exportHost(doc) {
  let h = $q("#rb-exphost"); if (h) h.remove();
  h = document.createElement("div"); h.id = "rb-exphost";
  h.innerHTML = doc.pages.map((p, i) => pageHTML(doc, i, "export")).join("");
  document.body.appendChild(h); fitLr(h); return h;
}
async function pageCanvas(node, scale) {
  return html2canvas(node, { scale, useCORS: true, backgroundColor: "#ffffff", logging: false, imageTimeout: 15000 });
}
/* ----- selectable text: an invisible text layer placed exactly over the page picture (like a searchable scan) ----- */
/* Fonts for the invisible text layer, one per script: Latin/Greek/Cyrillic, Kannada, Malayalam (loaded only when needed). */
/* One font per script; each loads only when a report uses that script.
   ranges: the script's own characters. Danda (U+0964/5) and the joiners stay with the word's script. */
const PDF_FONTS = {
  lat: { file: "NotoSans-ReportText.ttf", ranges: [] },
  kn: { file: "NotoSansKannada-ReportText.ttf", ranges: [[0x0C80, 0x0CFF]] },
  ml: { file: "NotoSansMalayalam-ReportText.ttf", ranges: [[0x0D00, 0x0D7F]] },
  deva: { file: "NotoSansDevanagari-ReportText.ttf", ranges: [[0x0900, 0x0963], [0x0966, 0x097F], [0xA8E0, 0xA8FF], [0x1CD0, 0x1CFF]] },
  beng: { file: "NotoSansBengali-ReportText.ttf", ranges: [[0x0980, 0x09FF]] },
  guru: { file: "NotoSansGurmukhi-ReportText.ttf", ranges: [[0x0A00, 0x0A7F]] },
  gujr: { file: "NotoSansGujarati-ReportText.ttf", ranges: [[0x0A80, 0x0AFF]] },
  orya: { file: "NotoSansOriya-ReportText.ttf", ranges: [[0x0B00, 0x0B7F]] },
  taml: { file: "NotoSansTamil-ReportText.ttf", ranges: [[0x0B80, 0x0BFF], [0x11FC0, 0x11FFF]] },
  telu: { file: "NotoSansTelugu-ReportText.ttf", ranges: [[0x0C00, 0x0C7F]] },
  arab: { file: "NotoSansArabic-ReportText.ttf", ranges: [[0x0600, 0x06FF], [0x0750, 0x077F], [0x08A0, 0x08FF], [0xFB50, 0xFDFF], [0xFE70, 0xFEFF]], rtl: true },
  olck: { file: "NotoSansOlChiki-ReportText.ttf", ranges: [[0x1C50, 0x1C7F]] },
  mtei: { file: "NotoSansMeeteiMayek-ReportText.ttf", ranges: [[0xABC0, 0xABFF], [0xAAE0, 0xAAFF]] }
};
Object.entries(PDF_FONTS).forEach(([k, F]) => { F.name = "RT_" + k; });
const LAT_KEEP = /[ -~ -ɏ̀-ͯͰ-ϿЀ-ӿḀ-ỿ -⁯₠-⃏℀-⅏←-⇿−∕∞≈≠≤≥■-◿✓✗]/;
const NEUTRAL = new Set([0x200C, 0x200D, 0x0964, 0x0965]);
function scriptOf(ch) {
  const c = ch.codePointAt(0);
  if (NEUTRAL.has(c)) return "";
  if (c < 0x0600) return "lat";
  for (const k in PDF_FONTS) if (PDF_FONTS[k].ranges.some(([a, b]) => c >= a && c <= b)) return k;
  return "lat";
}
const keepChar = (k, ch) => k === "lat" ? LAT_KEEP.test(ch) : (NEUTRAL.has(ch.codePointAt(0)) && k !== "arab" && k !== "olck" && k !== "mtei") || scriptOf(ch) === k;
const FONT_DATA = {};
function fontData(k) {
  if (!FONT_DATA[k]) FONT_DATA[k] = fetch("vendor/" + PDF_FONTS[k].file, { cache: "force-cache" }).then(r => { if (!r.ok) throw new Error("font " + r.status); return r.arrayBuffer(); })
    .then(buf => { const u = new Uint8Array(buf); let bin = ""; for (let i = 0; i < u.length; i += 32768) bin += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(bin); })
    .catch(e => { delete FONT_DATA[k]; throw e; });
  return FONT_DATA[k];
}
async function pdfFonts(text) {   // the fonts this document needs, loaded in parallel
  const need = new Set(["lat"]);
  for (const ch of text) { const k = scriptOf(ch); if (k && k !== "lat") need.add(k); }
  const out = {};
  await Promise.all([...need].map(k => fontData(k).then(d => out[k] = d).catch(e => console.warn("PDF text layer font", k, e))));
  return out;
}
function segments(word) {   // split a word into runs of one script; joiners stay with the run they are in
  const out = []; let cur = null, i = 0;
  for (const ch of word) {
    const sc = scriptOf(ch);
    if (!cur || (sc && cur.sc && sc !== cur.sc)) { cur = { sc, s: i, e: i }; out.push(cur); }
    else if (sc && !cur.sc) cur.sc = sc;
    cur.e = i + ch.length; i += ch.length;
  }
  out.forEach(sg => { if (!sg.sc) sg.sc = "deva"; });   // a lone danda or joiner
  return out;
}
function textRuns(pageNode) {
  const pr = pageNode.getBoundingClientRect(), runs = [];
  const tw = document.createTreeWalker(pageNode, NodeFilter.SHOW_TEXT, { acceptNode: n => /\S/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  const range = document.createRange();
  for (let n = tw.nextNode(); n; n = tw.nextNode()) {
    const host = n.parentElement; if (!host || host.closest(".rb-spacer,.rb-ov,.rb-el[data-rot]")) continue;   // rotated text stays in the picture only
    const cs = getComputedStyle(host); if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity === 0) continue;
    const clip = (host.closest(".rb-el") || pageNode).getBoundingClientRect();
    const re = /\S+/g; let m, line = null;
    const flush = () => { if (line) runs.push(line); line = null; };
    while ((m = re.exec(n.nodeValue))) {
      segments(m[0]).forEach((sg, si) => {
        range.setStart(n, m.index + sg.s); range.setEnd(n, m.index + sg.e);
        const rects = [...range.getClientRects()].filter(x => x.width > 0 && x.height > 0); if (!rects.length) return;
        const r = { left: Math.min(...rects.map(x => x.left)), right: Math.max(...rects.map(x => x.right)), top: Math.min(...rects.map(x => x.top)), bottom: Math.max(...rects.map(x => x.bottom)) };
        r.height = r.bottom - r.top;
        const cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2, txt = m[0].slice(sg.s, sg.e);
        if (cx < clip.left || cx > clip.right || cy < clip.top || cy > clip.bottom || cx < pr.left || cx > pr.right || cy < pr.top || cy > pr.bottom) { flush(); return; }   // clipped away on the page
        if (line && line.sc === sg.sc && (sg.sc === "lat" || si > 0) && Math.abs(r.top - line.t0) < r.height * .5 && r.left >= line.r - 2) {   // Indian-script fonts have no space glyph: one run per word
          line.text += (si === 0 ? " " : "") + txt; line.r = Math.max(line.r, r.right); line.b = Math.max(line.b, r.bottom);
        } else { flush(); line = { sc: sg.sc, text: txt, l: r.left - pr.left, t: r.top - pr.top, t0: r.top, r: r.right, b: r.bottom }; }
        line.R = line.r - pr.left; line.B = line.b - pr.top;
      });
    }
    flush();
  }
  return { runs, w: pr.width };
}
function addTextLayer(pdf, pageNode, wmm, have) {
  const { runs, w } = textRuns(pageNode), k = wmm / w;   // px -> mm
  let n = 0;
  runs.forEach(rn => {
    const F = PDF_FONTS[rn.sc]; if (!F || !have[rn.sc]) return;
    const text = [...rn.text].filter(ch => keepChar(rn.sc, ch)).join("").trim(); if (!text) return;
    const hmm = (rn.B - rn.t) * k, widthMM = (rn.R - rn.l) * k;
    pdf.setFont(F.name, "normal");
    pdf.setFontSize(Math.max(2, hmm / 25.4 * 72 * (rn.sc === "lat" ? .78 : .62)));
    let natural;
    if (F.rtl) { const api = window.jspdf.jsPDF.API, pa = api.processArabic; api.processArabic = null; try { natural = pdf.getTextWidth(text); } finally { api.processArabic = pa; } }   // measure unshaped, as written
    else natural = pdf.getTextWidth(text);
    const hs = natural > 0 ? Math.max(.2, Math.min(5, widthMM / natural)) : 1;
    pdf.text(text, rn.l * k, rn.t * k + hmm * (rn.sc === "lat" ? .78 : .7), { renderingMode: "invisible", horizontalScale: hs, baseline: "alphabetic" });
    n++;
  });
  return n;
}

/* jsPDF reshapes Arabic into presentation forms, which copy and search as odd characters. The text layer is invisible,
   so shaping isn't needed: create the document without that hook (right-to-left ordering stays). */
function newPdfNoShaping(jsPDF, opts) {
  const ev = (jsPDF.API && jsPDF.API.events) || [];
  const i = ev.findIndex(e => e[0] === "preProcessText" && e[1] === jsPDF.API.processArabic);
  const removed = i >= 0 ? ev.splice(i, 1)[0] : null;
  try { return new jsPDF(opts); } finally { if (removed) ev.splice(i, 0, removed); }
}

function fileBase(doc) { const L = rbPeriod(doc).label; return (doc.name.includes(L) ? doc.name : `${doc.name} - ${L}`).replace(/[–—]/g, "-").replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim(); }
function saveBlob(blob, name) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }
async function exportReport(fmt, opts = {}, progress) {
  const doc = ST.doc, own = progress; progress = t => { expSet(t); if (own) own(t); };
  if (EXPC) return toast("A download is already running", 3000, true);
  expStart();
  try { await exportRun(doc, fmt, opts, progress); }
  catch (e) { if (e.cancelled) { if (own) own("Download cancelled."); toast("Download cancelled", 3000); return; } throw e; }
  finally { expEnd(); }
}
async function exportRun(doc, fmt, opts, progress) {
  if (ST.editing) finishEdit();
  progress("Loading data…"); await ensureData(doc); fontsInDoc(doc);
  const libs = [mrLoad("vendor/html2canvas-pro.min.js")];
  if (fmt === "pdf") libs.push(mrLoad("vendor/jspdf.umd.min.js")); if (fmt === "pptx") libs.push(mrLoad("vendor/pptxgen.bundle.js"));
  await Promise.all(libs);
  const host = exportHost(doc); await imagesReady(host);
  const nodes = [...host.querySelectorAll(".rb-page")];
  const only = opts.page != null ? [opts.page] : nodes.map((_, i) => i);
  const scale = opts.hi ? 3 : 2, base = fileBase(doc);
  try {
    if (fmt === "pdf") {
      const { jsPDF } = window.jspdf; let pdf = null;
      const fonts = await pdfFonts(host.textContent);
      for (const i of only) {
        progress(`Creating PDF page ${i + 1} of ${nodes.length}…`); await expGate();
        const [wmm, hmm] = pageMM(doc, doc.pages[i]), cv = await pageCanvas(nodes[i], scale);
        const o = wmm > hmm ? "landscape" : "portrait";
        if (!pdf) { pdf = newPdfNoShaping(jsPDF, { orientation: o, unit: "mm", format: [wmm, hmm], compress: true }); Object.entries(fonts).forEach(([fk, data]) => { const F = PDF_FONTS[fk]; pdf.addFileToVFS(F.file, data); pdf.addFont(F.file, F.name, "normal"); }); }
        else pdf.addPage([wmm, hmm], o);
        pdf.addImage(cv.toDataURL("image/jpeg", opts.hi ? .95 : .9), "JPEG", 0, 0, wmm, hmm, undefined, "FAST");
        if (fonts.lat) addTextLayer(pdf, nodes[i], wmm, fonts);
        doc.pages[i].elements.forEach(e => {   // clickable links: element links and videos
          const url = e.link || (e.type === "video" ? e.props.url : "");
          if (url && /^https?:\/\//.test(url) && !e.hidden) pdf.link(e.x / MM, e.y / MM, e.w / MM, e.h / MM, { url });
        });
      }
      pdf.setProperties({ title: doc.name, author: doc.agency || "Sentimeter", creator: "Sentimeter" });
      pdf.save(base + ".pdf");
    } else if (fmt === "pptx") {
      const pptx = new PptxGenJS(); const [w0, h0] = pageMM(doc, doc.pages[0]);
      pptx.defineLayout({ name: "RB", width: w0 / 25.4, height: h0 / 25.4 }); pptx.layout = "RB"; pptx.title = doc.name; pptx.author = doc.agency || "Sentimeter";
      for (const i of only) {
        progress(`Creating slide ${i + 1} of ${nodes.length}…`); await expGate();
        const cv = await pageCanvas(nodes[i], scale), s = pptx.addSlide();
        const [wmm, hmm] = pageMM(doc, doc.pages[i]); const r = Math.min(w0 / wmm, h0 / hmm), W = wmm * r / 25.4, H = hmm * r / 25.4;
        s.addImage({ data: cv.toDataURL("image/jpeg", .92), x: (w0 / 25.4 - W) / 2, y: (h0 / 25.4 - H) / 2, w: W, h: H });
        s.addNotes(doc.pages[i].name);
      }
      progress("Saving…"); await pptx.writeFile({ fileName: base + ".pptx" });
    } else {
      const type = fmt === "jpg" ? "image/jpeg" : "image/png";
      for (const i of only) {
        progress(`Creating page ${i + 1} of ${nodes.length}…`); await expGate();
        const cv = await pageCanvas(nodes[i], scale);
        const blob = await new Promise(r => cv.toBlob(r, type, .92));
        saveBlob(blob, `${base} - page ${i + 1}.${fmt}`);
        await new Promise(r => setTimeout(r, 350));
      }
    }
    await expGate(); progress("Downloaded."); toast("Downloaded", 2500);
  } finally { host.remove(); }
}

/* ----- step 3: preview & download ----- */
function renderPreview(root) {
  const doc = ST.doc, mob = ST.pmode === "mobile";
  root.innerHTML = `<div class="rb-prevbar"><a class="btn" href="#builder-${ST.rid}">← Back to editor</a>
      <div class="rb-seg"><button type="button" data-pmode="desktop" class="${mob ? "" : "on"}">🖥 Desktop</button><button type="button" data-pmode="mobile" class="${mob ? "on" : ""}">📱 Mobile</button></div>
      <span class="spacer"></span><span class="hint" id="rb-exmsg"></span>
      <label class="rb-chk"><input type="checkbox" id="rb-hi" ${ST.hi ? "checked" : ""}> High resolution</label>
      <button type="button" class="btn" data-exp="png">PNG</button><button type="button" class="btn" data-exp="jpg">JPG</button><button type="button" class="btn" data-exp="pptx">PPTX</button><button type="button" class="btn primary" data-exp="pdf">Download PDF</button></div>
    <div class="rb-prevwrap ${mob ? "mobile" : ""}" id="rb-prevwrap"><p class="hint">Preparing ${doc.pages.length} page${doc.pages.length > 1 ? "s" : ""}…</p></div>`;
  const wrap = $q("#rb-prevwrap");
  ensureData(doc).then(() => {
    fontsInDoc(doc);
    const W = mob ? 340 : Math.min(980, wrap.clientWidth - 40);
    wrap.innerHTML = (mob ? `<div class="rb-phone"><div class="rb-phone-in">` : "") + doc.pages.map((p, i) => { const [pw, ph] = pageDims(doc, p), s = W / pw;
      return `<div class="rb-pv" style="width:${W}px;height:${Math.round(ph * s)}px"><div style="transform:scale(${s});transform-origin:0 0;width:${pw}px;height:${ph}px">${pageHTML(doc, i, "view")}</div></div>`; }).join("") + (mob ? `</div></div>` : "");
    fitLr(wrap);
  });
  root.onclick = async ev => {
    const pm = ev.target.closest("[data-pmode]"); if (pm) { ST.pmode = pm.dataset.pmode; renderPreview(root); return; }
    const lk = ev.target.closest("[data-link]"); if (lk) { window.open(lk.dataset.link, "_blank", "noopener"); return; }
    const ex = ev.target.closest("[data-exp]"); if (!ex || ex.disabled) return;
    const btns = $qa("[data-exp]", root); btns.forEach(b => b.disabled = true);
    const msg = $q("#rb-exmsg");
    try { await exportReport(ex.dataset.exp, { hi: $q("#rb-hi").checked }, t => msg.textContent = t); }
    catch (e) { msg.textContent = ""; toast(e.message || String(e), 7000, true); }
    finally { btns.forEach(b => b.disabled = false); }
  };
  $q("#rb-hi").onchange = e => ST.hi = e.target.checked;
}

/* ===== Routing, reports library, step 1 (select data) and editor wiring ===== */
const LIST = { items: null, tab: "reports", brand: "", err: "", type: "social" };
const isPaidList = () => LIST.type === "paid";
const libHash = () => isPaidList() ? "#builder-paid" : "#builder", newHash = () => isPaidList() ? "#builder-newpaid" : "#builder-new";
const tplList = () => isPaidList() ? PAID_TEMPLATE_LIST : TEMPLATE_LIST;
const ofType = i => (i.type === "paid") === isPaidList();
async function loadList() {
  try { LIST.items = (await smaApi("/rb/reports")).items || []; LIST.err = ""; } catch (e) { LIST.err = e.message; LIST.items = LIST.items || []; }
}
async function fetchDoc(rid) { return (await smaApi("/rb/reports/" + rid)).report; }
const stepsHTML = n => `<div class="rb-steps">${[["Select Data", 1], ["Build Report", 2], ["Preview & Download", 3]].map(([l, i]) => `<span class="rb-step ${i < n ? "done" : i === n ? "on" : ""}"><i>${i < n ? "✓" : i}</i>${l}</span>`).join('<span class="rb-stepline"></span>')}<span class="spacer"></span><span id="rb-status" class="hint"></span></div>`;

let RSEQ = 0;
async function rbRender(root) {
  const seq = ++RSEQ;
  const h = location.hash.slice(1), m = h.match(/^builder-(new|newpaid|r[0-9a-f]{10})(?:-(preview))?$/);
  if (!m || m[1].startsWith("new")) { LIST.type = h === "builder-paid" || h === "builder-newpaid" ? "paid" : "social"; RB_PAID = isPaidList(); try { renderBrandNav("builder"); } catch (e) {} }
  if (!SMA.brands) { root.innerHTML = `<p class="hint" style="padding:24px">Loading brands…</p>`; try { SMA.brands = (await smaApi("/brands")).brands; } catch (e) { root.innerHTML = `<p class="neg-c" style="padding:24px">${esc(e.message)}</p>`; return; } }
  if (ST && ST.rid && ST.dirty && (!m || m[1] !== ST.rid)) saveDoc();
  if (!m) return renderLibrary(root);
  if (m[1].startsWith("new")) return renderStep1(root);
  if (!ST || ST.rid !== m[1]) {
    root.innerHTML = `<div class="rb-loading"><span class="rb-spin"></span>Opening report…</div>`;
    try { const d = await fetchDoc(m[1]); if (seq !== RSEQ) return; openDoc(d, m[1]); } catch (e) { root.innerHTML = `<div class="card" style="margin:24px"><p class="empty">${esc(e.message)}. <a href="#builder">Back to reports</a></p></div>`; return; }
  }
  if (m[2]) { ST.step = 3; root.className = "rb-pv-root"; root.innerHTML = `<div class="rb-shell">${stepsHTML(3)}<div id="rb-prev"></div></div><div id="rb-toast" class="rb-toast"></div>`; renderPreview($q("#rb-prev")); $q("#rb-status").innerHTML = saveStatus(); return; }
  ST.step = 2; renderEditor(root, seq);
}
/* brand header/footer styles (saved per brand on the server) */
const BSTYLE = {};
async function brandStyle(bid, fresh) {
  if (!bid) return {};
  if (!fresh && BSTYLE[bid]) return BSTYLE[bid];
  try { BSTYLE[bid] = (await smaApi(`/rb/brandstyle/${bid}`)).style || {}; } catch (e) { BSTYLE[bid] = BSTYLE[bid] || {}; }
  return BSTYLE[bid];
}
function brandLogoFor(bid) { const b = SMA.brands.find(x => x.id === bid); const u = b && b.logo ? logoUrl(b) : ""; if (!u) toast(bid ? "This brand has no logo yet: add one in Brand › Settings, or upload one here" : "Choose the report's brand first", 4500, true); return u; }
/* manual follower counts (follower comparison): saved per brand, platform and month */
if (!document.__rbFman) { document.__rbFman = 1; document.addEventListener("change", async ev => { const t = ev.target; if (!t || !t.dataset || !t.dataset.fman || !ST || !ST.doc) return;
  const e = selEls()[0], b = e && brandOf(ST.doc, e.props.cfg); if (!b) return; const [net, month] = t.dataset.fman.split("|");
  try { const r = await smaApi(`/brands/${b.id}/followers/manual`, { method: "POST", body: JSON.stringify({ net, month, value: t.value.trim() }) });
    (SMA.extra[b.id] = SMA.extra[b.id] || {}).follow_manual = r.follow_manual || {}; toast("Follower count saved"); renderStage(); renderNavSoon(); renderRight(); }
  catch (err) { toast(err.message || String(err), 5000, true); } }); }
/* recently used colours: remember a colour when it's chosen; a swatch click applies it */
if (!document.__rbRc) { document.__rbRc = 1;
  document.addEventListener("change", ev => { const t = ev.target; if (t && t.closest && t.closest(".rb-col") && !t.dataset.rc) rememberColor(t.value); });
  document.addEventListener("click", ev => { const b = ev.target.closest && ev.target.closest(".rb-rc [data-rc]"); if (!b) return; ev.preventDefault();
    const col = b.closest(".rb-colw").querySelector(".rb-col"), hx = col && col.querySelector(".hex"), pk = col && col.querySelector('input[type="color"]'); if (!hx) return;
    hx.value = b.dataset.rc; if (pk) pk.value = b.dataset.rc.toLowerCase(); col.classList.remove("is-transp"); rememberColor(b.dataset.rc);
    hx.dispatchEvent(new Event("input", { bubbles: true })); hx.dispatchEvent(new Event("change", { bubbles: true })); }); }
/* a colour input's "transparent" button */
if (!document.__rbTransp) { document.__rbTransp = 1; document.addEventListener("click", ev => { const b = ev.target.closest && ev.target.closest(".rb-transp"); if (!b) return; ev.preventDefault();
  const hx = b.parentElement.querySelector(".hex"); if (!hx) return; hx.value = "transparent"; b.parentElement.classList.add("is-transp");
  hx.dispatchEvent(new Event("input", { bubbles: true })); hx.dispatchEvent(new Event("change", { bubbles: true })); }); }
function applyBrandStyle(doc, st) {
  let n = 0;
  ["header", "footer"].forEach(k => { if (st && st[k]) { doc[k] = Object.assign({}, doc[k], clone(st[k])); n++; } });
  return n;
}
function openDoc(d, rid) {
  ST = { doc: d, rid, page: 0, sel: [], zoom: 1, fit: true, grid: 8, snap: true, showGrid: false, hist: [], fut: [], dirty: false, editing: null, etab: "content", rtab: "page", ltab: "el", savedAt: d.updated ? Date.parse(d.updated) : null };
  d.assets = d.assets || []; d.theme = d.theme || { font: "Inter", accent: "#6739F5", ink: "#17132B" };
  ST.hist = [snapshot()]; fontsInDoc(d);
  RB_PAID = isPaidDoc(d); LIST.type = RB_PAID ? "paid" : "social"; try { renderBrandNav("builder"); } catch (e) {}
  if (d.brand && typeof setCurBrand === "function" && SMA.brands.some(b => b.id === d.brand)) { try { setCurBrand(d.brand); renderBrandNav("builder"); } catch (e) {} }
}

/* ----- library tab: each brand's header and footer, edited with a live preview ----- */
const BSE = { bid: "", doc: null, saved: null };
async function renderBrandStyles(root) {
  const bids = (SMA.brands || []).map(b => b.id);
  if (!BSE.bid || !bids.includes(BSE.bid)) BSE.bid = (typeof curBrand === "function" && curBrand() ? curBrand().id : "") || bids[0] || "";
  if (!BSE.doc || BSE.doc.brand !== BSE.bid) {
    const st = await brandStyle(BSE.bid, true), d = newDoc({ brand: BSE.bid, name: "Sample report" });
    applyBrandStyle(d, st); d.pages = [newPage("Cover"), newPage("Preview")]; BSE.doc = d; BSE.saved = JSON.stringify([d.header, d.footer]); BSE.has = st;
  }
  const d = BSE.doc, dirty = JSON.stringify([d.header, d.footer]) !== BSE.saved, st = BSE.has || {}, bn = brandName(BSE.bid);
  const A = k => `data-bsk="header.${k}"`, AF = k => `data-bsk="footer.${k}"`;
  const box = $q("#rb-bse");
  const html = `<div class="rb-bse-top"><label class="rb-f" style="margin:0;min-width:240px"><span>Brand</span><select id="bse-brand">${SMA.brands.map(b => opt(b.id, b.name, BSE.bid)).join("")}</select></label>
      <span class="hint">${st.header || st.footer ? `Saved ${st.header_at || st.footer_at ? esc(relAgo(st.header_at || st.footer_at)) : ""}${st.header_by || st.footer_by ? " by " + esc(st.header_by || st.footer_by) : ""}. New ${esc(bn)} reports start with this header and footer.` : `${esc(bn)} uses the default header and footer. Save to give its reports their own.`}</span>
      <span class="spacer" style="flex:1"></span><span class="hint" id="bse-msg">${dirty ? "Unsaved changes" : ""}</span>
      ${st.header || st.footer ? `<button type="button" class="btn danger" data-bse="reset">Back to default</button>` : ""}<button type="button" class="btn primary" data-bse="save" ${dirty || !(st.header && st.footer) ? "" : "disabled"}>Save ${esc(bn)}'s header & footer</button></div>
    <div class="rb-bse-grid"><div class="rb-bse-form card"><div class="card-body">
        <div class="rb-libtabs" style="margin:0 0 10px"><button type="button" data-bsetab="header" class="${BSE.tab !== "footer" ? "on" : ""}">Header</button><button type="button" data-bsetab="footer" class="${BSE.tab === "footer" ? "on" : ""}">Footer</button></div>
        ${BSE.tab === "footer" ? hfFooterFields(d.footer, AF, "bsef") + `<p class="rb-note">Agency name, website and copyright wording are set per report in its Report tab.</p>` : hfHeaderFields(d.header, A, "bse")}</div></div>
      <div class="rb-bse-prev"><div class="rb-bse-scale" id="bse-prev"></div><p class="hint">Preview: page 2 of a ${esc(bn)} report (the first page follows the “First page” setting). Reports already made keep their own header and footer (open one and use “Use saved header / footer” to update it).</p></div></div>`;
  if (!box) return html;
  box.innerHTML = html; bseBind(root); bsePreview();
}
function bsePreview() {
  const host = $q("#bse-prev"); if (!host || !BSE.doc) return;
  const d = BSE.doc, [pw, ph] = pageDims(d, d.pages[1]), w = host.clientWidth || 560, z = Math.min(1, w / pw);
  host.style.height = Math.round(ph * z) + "px";   // an inner page (page 2): the first page often hides the header
  host.innerHTML = `<div style="transform:scale(${z});transform-origin:0 0;width:${pw}px;height:${ph}px">${pageHTML(d, 1, "view")}</div>`;
  fitLr(host);
  const msg = $q("#bse-msg"), dirty = JSON.stringify([d.header, d.footer]) !== BSE.saved; if (msg) msg.textContent = dirty ? "Unsaved changes" : "";
  const sv = $q('[data-bse="save"]'); if (sv) sv.disabled = !dirty && !!(BSE.has && BSE.has.header && BSE.has.footer);
}
function bseBind(root) {
  const box = $q("#rb-bse"); if (!box) return;
  $q("#bse-brand").onchange = e => { BSE.bid = e.target.value; BSE.doc = null; renderBrandStyles(root); };
  const onIn = (ev, final) => { const t = ev.target, k = t.dataset && t.dataset.bsk; if (!k) return;
    let v = t.type === "checkbox" ? t.checked : t.value; if (t.type === "number") v = t.value === "" ? 0 : +t.value;
    if (t.classList.contains("hex") && v && !/^#[0-9a-f]{3,8}$/i.test(v) && v !== "transparent") return;
    if (t.type === "color") { const hx = t.parentElement.querySelector(".hex"); if (hx) hx.value = v; t.parentElement.classList.remove("is-transp"); }
    setPath(BSE.doc, k, v); bsePreview(); if (final && /firstPage$/.test(k)) renderBrandStyles(root); };
  box.oninput = ev => onIn(ev, false); box.onchange = ev => onIn(ev, true);
  box.onclick = async ev => {
    const tb = ev.target.closest("[data-bsetab]"); if (tb) { BSE.tab = tb.dataset.bsetab; return renderBrandStyles(root); }
    const ac = ev.target.closest("[data-act]");
    if (ac && /^bsef:(up|brand|clear)$/.test(ac.dataset.act)) { const m = ac.dataset.act.slice(5);
      if (m === "clear") delete BSE.doc.footer.logo; else { const url = m === "brand" ? brandLogoFor(BSE.bid) : await pickLogo().catch(() => null); if (!url) return; BSE.doc.footer.logo = url; }
      return renderBrandStyles(root); }
    if (ac && /^bse2?:(up|clear)$/.test(ac.dataset.act)) { const two = ac.dataset.act.startsWith("bse2"), k = two ? "logo2" : "logo";
      if (ac.dataset.act.endsWith("clear")) delete BSE.doc.header[k]; else { const url = await pickLogo().catch(() => null); if (!url) return; BSE.doc.header[k] = url; BSE.doc.header[two ? "agencyLogo" : "clientLogo"] = true; }
      return renderBrandStyles(root); }
    const b = ev.target.closest("[data-bse]"); if (!b) return;
    const bid = BSE.bid, bn = brandName(bid);
    try {
      if (b.dataset.bse === "save") {
        await smaApi(`/rb/brandstyle/${bid}`, { method: "PUT", body: JSON.stringify({ part: "header", value: BSE.doc.header }) });
        BSTYLE[bid] = (await smaApi(`/rb/brandstyle/${bid}`, { method: "PUT", body: JSON.stringify({ part: "footer", value: BSE.doc.footer }) })).style;
        BSE.has = BSTYLE[bid]; BSE.saved = JSON.stringify([BSE.doc.header, BSE.doc.footer]); toast(`Saved: new ${bn} reports start with this header and footer`, 4000);
      } else if (b.dataset.bse === "reset") {
        if (b.dataset.arm !== "1") { b.dataset.arm = "1"; b.textContent = "Click again to confirm"; return; }
        await smaApi(`/rb/brandstyle/${bid}`, { method: "PUT", body: JSON.stringify({ part: "header", value: null }) });
        BSTYLE[bid] = (await smaApi(`/rb/brandstyle/${bid}`, { method: "PUT", body: JSON.stringify({ part: "footer", value: null }) })).style;
        BSE.doc = null; toast(`${bn} is back to the default header and footer`);
      }
    } catch (e) { toast(e.message, 5000, true); }
    renderBrandStyles(root);
  };
}
/* ----- library: reports and templates ----- */
async function renderLibrary(root) {
  root.className = "";
  if (!LIST.items) { root.innerHTML = libHead() + `<div class="rb-loading"><span class="rb-spin"></span>Loading reports…</div>`; bindLibHead(root); await loadList(); if (current() !== "builder" || location.hash !== libHash()) return; }
  const bf = LIST.brand, items = (LIST.items || []).filter(i => ofType(i) && (!bf || i.brand === bf || i.template_for === bf));
  const reports = items.filter(i => i.kind === "report"), tpls = items.filter(i => i.kind === "template");
  const row = i => `<tr><td><a href="#builder-${i.id}" class="rb-ln">${esc(i.name)}</a></td><td>${esc(brandName(i.brand) || "–")}</td><td>${esc(i.period || "–")}</td><td>${i.pages}</td><td>${relAgo(i.updated)}<div class="hint">${esc(i.updated_by || "")}</div></td>
    <td class="r" style="white-space:nowrap"><a class="btn" href="#builder-${i.id}">Open</a> <a class="btn" href="#builder-${i.id}-preview">Preview</a> <button type="button" class="btn" data-dupr="${i.id}">Duplicate</button> <button type="button" class="btn danger" data-delr="${i.id}">Delete</button></td></tr>`;
  root.innerHTML = libHead() + (LIST.err ? `<p class="neg-c">${esc(LIST.err)}</p>` : "") + `
    <div class="rb-libtabs"><button type="button" data-ltabl="reports" class="${LIST.tab === "reports" ? "on" : ""}">Reports (${reports.length})</button><button type="button" data-ltabl="templates" class="${LIST.tab === "templates" ? "on" : ""}">Templates (${tplList().length + tpls.length})</button><button type="button" data-ltabl="brands" class="${LIST.tab === "brands" ? "on" : ""}">Brand headers & footers</button>
      <span class="spacer"></span><select id="rb-lbrand" aria-label="Filter by brand" ${LIST.tab === "brands" ? "hidden" : ""}><option value="">All brands</option>${SMA.brands.map(b => opt(b.id, b.name, bf)).join("")}</select></div>
    ${LIST.tab === "brands" ? `<div id="rb-bse"><div class="rb-loading"><span class="rb-spin"></span>Loading…</div></div>` : LIST.tab === "reports" ? (reports.length ? `<div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Report</th><th>Brand</th><th>Period</th><th>Pages</th><th>Updated</th><th></th></tr></thead><tbody>${reports.map(row).join("")}</tbody></table></div></div>`
      : `<div class="card"><div class="rb-empty-state">${icon("table", 40)}<h3>No ${isPaidList() ? "paid ads" : "custom"} reports${bf ? " for this brand" : ""} yet</h3><p>${isPaidList() ? "Pick a brand and period, start from a paid media template or a blank page, and drag in spend, results, campaigns and top ads from the brand's Meta ad accounts." : "Pick a brand and period, start from a template or a blank page, and drag in analytics and your own content."}</p><a class="btn primary" href="${newHash()}">Create your first report</a></div></div>`)
    : `<div class="rb-subh2">Sentimeter templates</div><div class="rb-tplgrid">${tplList().map(([k, n, d]) => `<div class="rb-tplcard"><div class="rb-tplic">${icon(k.startsWith("paid_") ? (k === "paid_campaign" ? "table" : k === "paid_onepage" ? "kpi" : "bar") : k === "competitor" ? "competitor" : k === "sentiment" ? "sentiment" : k === "listening" || k === "listenfull" ? "mentions" : k === "campaign" ? "tags" : "line", 26)}</div><b>${esc(n)}</b><span>${esc(d)}</span><a class="btn primary" href="${newHash()}" data-usetpl="b:${k}">Use template</a></div>`).join("")}</div>
      <div class="rb-subh2">Your templates</div>${tpls.length ? `<div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Template</th><th>For</th><th>Pages</th><th>Updated</th><th></th></tr></thead><tbody>${tpls.map(i => `<tr><td><b>${esc(i.name)}</b></td><td>${esc(brandName(i.template_for) || "All brands")}</td><td>${i.pages}</td><td>${relAgo(i.updated)}</td>
        <td class="r" style="white-space:nowrap"><a class="btn primary" href="${newHash()}" data-usetpl="s:${i.id}">Use</a> <a class="btn" href="#builder-${i.id}">Edit</a> <button type="button" class="btn" data-dupr="${i.id}">Duplicate</button> <button type="button" class="btn danger" data-delr="${i.id}">Delete</button></td></tr>`).join("")}</tbody></table></div></div>`
      : `<p class="hint">Open any report and click <b>Save as Template</b> to reuse its layout, for every brand or for one client.</p>`}`}`;
  bindLibHead(root);
  if (LIST.tab === "brands") renderBrandStyles(root);
  root.onclick = async ev => {
    if (ev.target.closest("#rb-bse")) return;   // the brand header/footer editor handles its own clicks
    const t = ev.target.closest("[data-ltabl]"); if (t) { LIST.tab = t.dataset.ltabl; renderLibrary(root); return; }
    const u = ev.target.closest("[data-usetpl]"); if (u) { NEWR.tpl = u.dataset.usetpl; return; }
    const dp = ev.target.closest("[data-dupr]"); if (dp) { try { const d = await fetchDoc(dp.dataset.dupr); delete d.id; d.name = d.name + " (copy)"; await putDoc("new", d); await loadList(); renderLibrary(root); } catch (e) { alert(e.message); } return; }
    const dl = ev.target.closest("[data-delr]"); if (dl) { if (dl.dataset.arm !== "1") { dl.dataset.arm = "1"; dl.textContent = "Click again to delete"; return; }
      try { await smaApi("/rb/reports/" + dl.dataset.delr, { method: "DELETE" }); await loadList(); renderLibrary(root); } catch (e) { alert(e.message); } }
  };
  const lb = $q("#rb-lbrand"); if (lb) lb.onchange = e => { LIST.brand = e.target.value; renderLibrary(root); };
}
const libHead = () => isPaidList()
  ? `<div class="page-head"><div><h1>Paid Ads Report Builder</h1><p class="sub">Build branded paid media reports from each brand's Facebook and Instagram ad accounts: spend, reach, results, campaigns, placements and top ads, with your own commentary. Export as PDF, PPTX or images.</p></div><a class="btn primary" href="#builder-newpaid" data-usetpl="">+ New paid ads report</a></div>`
  : `<div class="page-head"><div><h1>Custom Report Builder</h1><p class="sub">Build fully branded, multi-page reports with live analytics, your own text, images and videos, and export them as PDF, PPTX or images.</p></div><a class="btn primary" href="#builder-new" data-usetpl="">+ New report</a></div>`;
function bindLibHead(root) { $qa("[data-usetpl]", root).forEach(a => a.addEventListener("click", () => NEWR.tpl = a.dataset.usetpl)); }

/* ----- step 1: select data ----- */
const NEWR = { tpl: "", brand: "", name: "", client: "", preset: "last_month", from: "", to: "", compare: "prev", orient: "landscape" };
async function renderStep1(root) {
  root.className = "";
  if (!LIST.items) await loadList();
  if (!NEWR.brand) NEWR.brand = (typeof curBrand === "function" && curBrand() ? curBrand().id : "") || (SMA.brands[0] || {}).id || "";
  const b = SMA.brands.find(x => x.id === NEWR.brand);
  if (NEWR.tpl.startsWith("b:") && !tplList().some(x => "b:" + x[0] === NEWR.tpl)) NEWR.tpl = "";
  const saved = (LIST.items || []).filter(i => i.kind === "template" && ofType(i) && (!i.template_for || i.template_for === NEWR.brand));
  const pb = b && b.meta && !b.meta.can_read_ads && isPaidList();
  const [a, z] = presetRange(NEWR.preset, NEWR.from, NEWR.to);
  root.innerHTML = `<div class="rb-shell">${stepsHTML(1)}<div class="rb-s1">
    <div class="card"><div class="card-head"><h2>Client, brand and period</h2></div><div class="card-body rb-s1f">
      ${F("Brand", `<select id="n-brand">${SMA.brands.map(x => opt(x.id, x.name, NEWR.brand)).join("")}</select>`)}
      ${F("Client name", inTxt('id="n-client"', NEWR.client || (b ? b.name : ""), "Shown as {{client_name}}"))}
      ${pb ? `<p class="neg-c" style="margin:0;font-size:13px">${esc(b.name)} can't read ads yet: reconnect Facebook &amp; Instagram with ads access in <a href="#sma-${b.id}-settings">its Settings</a>. You can still build the report; the paid widgets fill in once it's connected.</p>` : ""}
      ${F("Report name", inTxt('id="n-name"', NEWR.name, (b ? b.name + " – " : "") + (isPaidList() ? "Monthly Paid Media Report" : "Monthly Social Media Report")))}
      ${F("Reporting period", `<select id="n-preset">${PRESETS.map(([k, l]) => opt(k, l, NEWR.preset)).join("")}</select>`, rangeLabel(a, z))}
      ${NEWR.preset === "custom" ? `<div class="rb-2">${F("From", `<input type="date" id="n-from" value="${NEWR.from || a}">`)}${F("To", `<input type="date" id="n-to" value="${NEWR.to || z}">`)}</div>` : ""}
      ${F("Page orientation", `<select id="n-orient">${[["landscape", "Landscape (A4)"], ["portrait", "Portrait (A4)"]].map(([k, l]) => opt(k, l, NEWR.orient)).join("")}</select>`, "Templates are laid out to fit; you can still change single pages.")}
      ${F("Compare with", `<select id="n-cmp">${[["prev", "Previous period"], ["year", "Same period last year"], ["none", "No comparison"]].map(([k, l]) => opt(k, l, NEWR.compare)).join("")}</select>`)}
    </div></div>
    <div class="card"><div class="card-head"><h2>Start from</h2></div><div class="card-body"><div class="rb-starts">
      <label class="rb-start ${!NEWR.tpl ? "on" : ""}"><input type="radio" name="n-tpl" value="" ${!NEWR.tpl ? "checked" : ""}><b>Blank report</b><span>An empty A4 page with your header and footer.</span></label>
      ${tplList().map(([k, n, d]) => `<label class="rb-start ${NEWR.tpl === "b:" + k ? "on" : ""}"><input type="radio" name="n-tpl" value="b:${k}" ${NEWR.tpl === "b:" + k ? "checked" : ""}><b>${esc(n)}</b><span>${esc(d)}</span></label>`).join("")}
      ${saved.map(i => `<label class="rb-start ${NEWR.tpl === "s:" + i.id ? "on" : ""}"><input type="radio" name="n-tpl" value="s:${i.id}" ${NEWR.tpl === "s:" + i.id ? "checked" : ""}><b>${esc(i.name)}</b><span>Your template · ${i.pages} page${i.pages === 1 ? "" : "s"}${i.template_for ? " · " + esc(brandName(i.template_for)) : ""}</span></label>`).join("")}
    </div></div></div>
    <div class="rb-s1a"><a class="btn" href="${libHash()}">Cancel</a><span id="n-msg" class="hint"></span><button type="button" class="btn primary" id="n-go">Continue to Build Report →</button></div></div></div><div id="rb-toast" class="rb-toast"></div>`;
  const keep = () => { NEWR.brand = $q("#n-brand").value; NEWR.client = $q("#n-client").value; NEWR.name = $q("#n-name").value; NEWR.compare = $q("#n-cmp").value; NEWR.orient = $q("#n-orient").value; if ($q("#n-from")) { NEWR.from = $q("#n-from").value; NEWR.to = $q("#n-to").value; } const t = $q('input[name="n-tpl"]:checked'); NEWR.tpl = t ? t.value : ""; };
  $q("#n-brand").onchange = () => { keep(); NEWR.client = ""; renderStep1(root); };
  $q("#n-preset").onchange = e => { keep(); NEWR.preset = e.target.value; renderStep1(root); };
  $qa('input[name="n-tpl"]').forEach(r => r.onchange = () => { keep(); $qa(".rb-start").forEach(l => l.classList.toggle("on", l.contains(r) && r.checked)); });
  $q("#n-go").onclick = async () => {
    keep(); const btn = $q("#n-go"), msg = $q("#n-msg"); btn.disabled = true; msg.textContent = "Creating…";
    try {
      const b2 = SMA.brands.find(x => x.id === NEWR.brand);
      let doc;
      if (NEWR.tpl.startsWith("s:")) { doc = await fetchDoc(NEWR.tpl.slice(2)); delete doc.id; doc.kind = "report"; doc.template_for = ""; doc.brand = NEWR.brand; doc.pages.forEach(p => p.elements.forEach(e => e.id = uid())); }
      else { doc = newDoc({ brand: NEWR.brand, orientation: NEWR.orient }); if (isPaidList()) doc.type = "paid"; if (NEWR.tpl.startsWith("b:")) { if (b2) { try { await grpLoad(b2, false); } catch (e) {} } applyBuiltin(doc, NEWR.tpl.slice(2)); } }
      if (isPaidList()) doc.type = "paid";
      doc.client = NEWR.client || (b2 ? b2.name : ""); doc.compare = NEWR.compare;
      if (!NEWR.tpl.startsWith("s:")) applyBrandStyle(doc, await brandStyle(NEWR.brand, true));   // the brand's own header and footer (saved templates keep theirs)
      doc.period = NEWR.preset === "custom" ? { preset: "custom", from: NEWR.from, to: NEWR.to } : { preset: NEWR.preset };
      doc.name = NEWR.name.trim() || `${b2 ? b2.name + " – " : ""}${NEWR.tpl.startsWith("b:") ? tplList().find(x => "b:" + x[0] === NEWR.tpl)[1] : NEWR.tpl.startsWith("s:") ? doc.name : isPaidList() ? "Paid Media Report" : "Social Media Report"}`;
      const j = await putDoc("new", doc); doc.id = j.id; LIST.items = null;
      openDoc(doc, j.id); ST.savedAt = Date.now();
      Object.assign(NEWR, { tpl: "", name: "", client: "" });
      location.hash = "builder-" + j.id;
    } catch (e) { msg.textContent = e.message; msg.className = "neg-c"; btn.disabled = false; }
  };
}

/* ----- editor shell ----- */
function fitZoom() {
  const sc = $q("#rb-scroll"); if (!sc) return 1;
  const [pw] = pageDims(ST.doc, curPage());
  return clamp(Math.floor((sc.clientWidth - 48) / pw * 20) / 20, .3, 2);
}
async function renderEditor(root, seq) {
  root.className = "rb-ed-root";
  root.innerHTML = `<div class="rb-shell ed">${stepsHTML(2)}<div class="rb-top" id="rb-top"></div>
    <div class="rb-main"><aside class="rb-left" id="rb-left"></aside><div class="rb-nav" id="rb-nav"></div>
      <div class="rb-stage"><div class="rb-pagebar" id="rb-pagebar"></div><div class="rb-scroll" id="rb-scroll"><div class="rb-host" id="rb-stage-host"></div><div class="rb-ctx" id="rb-ctx" hidden></div></div>
        <div class="rb-drawerbtns"><button type="button" class="btn" data-drawer="left">＋ Elements</button><button type="button" class="btn" data-drawer="right">☰ Properties</button></div></div>
      <aside class="rb-right" id="rb-right"></aside></div></div><div id="rb-toast" class="rb-toast"></div><div class="rb-menu" id="rb-pmenu" hidden></div>`;
  renderTop(); renderLeft(); $q("#rb-nav").innerHTML = `<p class="hint" style="padding:8px">…</p>`; renderRight();
  $q("#rb-stage-host").innerHTML = `<div class="rb-loading"><span class="rb-spin"></span>Loading analytics data…</div>`;
  if (!LIST.items) loadList().then(() => ST.ltab === "tpl" && renderLeft());
  try { await ensureData(ST.doc); } catch (e) { toast("Some analytics could not be loaded: " + e.message, 6000, true); }
  brandStyle(ST.doc.brand).then(() => { if (ST && ["header", "footer"].includes(ST.rtab) && !selEls().length) renderRight(); });
  if (current() !== "builder" || !$q("#rb-stage-host") || seq !== RSEQ) return;   // a newer render took over
  if (ST.fit) ST.zoom = fitZoom();
  renderTop(); renderNav(); renderStage(); renderRight();
  bindEditor(root);
}
function setPeriod(p) { ST.doc.period = p; MODELS.clear(); commit("period");
  const own = ST.doc.pages.reduce((a, pg) => a + pg.elements.filter(e => e.type === "widget" && e.props.cfg && e.props.cfg.period && e.props.cfg.period.preset && e.props.cfg.period.preset !== "report").length, 0);
  ensureData(ST.doc).then(() => { renderTop(); renderStage(); renderNavSoon(); renderRight();
    if (own) toast(`Report period updated. ${own} element${own > 1 ? "s keep their" : " keeps its"} own period (set Period to "Report period" in their Content tab to follow the report).`, 6000); }); }

function bindEditor(root) {
  const host = $q("#rb-stage-host"), scroll = $q("#rb-scroll");
  host.addEventListener("pointerdown", onPointerDown);
  host.addEventListener("dblclick", ev => {
    const n = ev.target.closest(".rb-el"); if (!n) return; const e = findEl(n.dataset.id); if (!e) return;
    if (e.type === "text") { if (ST.editing !== e.id) { startEdit(e.id); selectWordAt(ev.clientX, ev.clientY); } }   // already editing: the browser selects the word
    else if (e.type === "image" && !e.locked) pickFile("image", f => uploadInto(e.id, f));
    else if (e.type === "widget") { ST.etab = "content"; renderRight(); openDrawer("right"); }
  });
  host.addEventListener("input", ev => { if (ev.target.closest(".rb-txt.editing")) fitTextHeight(ST.editing); });
  host.addEventListener("paste", ev => {   // paste into a text box: structure only, so the box's formatting keeps working
    if (!ev.target.closest || !ev.target.closest(".rb-txt.editing")) return;
    const cd = ev.clipboardData; if (!cd) return;
    ev.preventDefault();
    const html = pasteHTML(cd.getData("text/html"), cd.getData("text/plain"));
    if (html) document.execCommand("insertHTML", false, html);
    fitTextHeight(ST.editing);
  });
  host.addEventListener("focusout", ev => { if (ev.target.classList && ev.target.classList.contains("editing")) setTimeout(() => { if (ST.editing && !(document.activeElement && document.activeElement.closest && document.activeElement.closest("#rb-ctx"))) finishEdit(); }, 120); });
  // drop from library / files
  scroll.addEventListener("dragover", ev => { if ([...ev.dataTransfer.types].some(t => t === "text/rb" || t === "Files")) { ev.preventDefault(); ev.dataTransfer.dropEffect = "copy"; } });
  scroll.addEventListener("drop", ev => {
    ev.preventDefault(); const pg = $q("#rb-stage-host .rb-page"); if (!pg) return;
    const at = pagePoint(ev), k = ev.dataTransfer.getData("text/rb");
    if (ev.dataTransfer.files && ev.dataTransfer.files.length) { const tgt = ev.target.closest(".rb-el"), e = tgt && findEl(tgt.dataset.id); if (e && (e.type === "image" || e.type === "video") && ev.dataTransfer.files.length === 1) uploadInto(e.id, ev.dataTransfer.files[0]); else dropFiles([...ev.dataTransfer.files], at); return; }
    if (k) addLib(k, at);
  });
  // left panel
  const L = $q("#rb-left");
  L.addEventListener("dragstart", ev => { const t = ev.target.closest("[data-kind]"); if (t) { ev.dataTransfer.setData("text/rb", t.dataset.kind); ev.dataTransfer.effectAllowed = "copy"; } });
  L.addEventListener("click", async ev => {
    const lt = ev.target.closest("[data-ltab]"); if (lt) { ST.ltab = lt.dataset.ltab; renderLeft(); return; }
    const t = ev.target.closest("[data-kind]"); if (t) { addLib(t.dataset.kind); closeDrawers(); return; }
    const a = ev.target.closest("[data-asset]"); if (a) { const e = makeEl(a.dataset.atype === "video" ? "video" : "image", ST.doc); if (e.type === "image") e.props.src = a.dataset.asset; else { e.props.src = a.dataset.asset; e.props.thumb = a.dataset.thumb; e.props.title = a.title.replace(/\.\w+$/, ""); } if (a.classList.contains("dark")) e.style.bg = "#17123A"; if (/logo/.test(a.title)) { e.props.fit = "contain"; e.w = 200; e.h = 100; } addElement(e); return; }
    const tp = ev.target.closest("[data-tpl]"); if (tp) return applyTpl(tp.dataset.tpl, tp.dataset.how);
    const ac = ev.target.closest('[data-act="upload"]'); if (ac) pickAny(f => dropFiles([f]));
  });
  L.addEventListener("input", ev => { if (ev.target.id === "rb-lq") { ST.lq = ev.target.value; ST.lqFocus = true; renderLeft(); } });
  L.addEventListener("toggle", ev => { const d = ev.target.closest("[data-sec]"); if (d) { ST.closed = ST.closed || {}; ST.closed[d.dataset.sec] = !d.open; } }, true);
  // page navigator
  const nav = $q("#rb-nav");
  nav.addEventListener("click", ev => {
    const m = ev.target.closest("[data-pmenu]"); if (m) { ev.stopPropagation(); return pageMenu(+m.dataset.pmenu, m); }
    if (ev.target.closest('[data-act="addpage"]')) return insertPage(ST.page + 1);
    const th = ev.target.closest(".rb-th"); if (th) { if (ev.detail >= 2 && ev.target.closest(".rb-thl .t")) return renamePage(+th.dataset.pi);   // double-click on the name: rename
      if (+th.dataset.pi === ST.page && !ST.editing) { if (ST.sel.length) { ST.sel = []; renderStage(); renderRight(); } return; } if (ST.editing) finishEdit(); ST.page = +th.dataset.pi; ST.sel = []; if (ST.fit) ST.zoom = fitZoom(); renderAll(); }
  });
  nav.addEventListener("dblclick", ev => { const th = ev.target.closest(".rb-th"); if (th) renamePage(+th.dataset.pi); });
  nav.addEventListener("dragstart", ev => { const th = ev.target.closest(".rb-th"); if (th) { ev.dataTransfer.setData("text/rbpage", th.dataset.pi); ev.dataTransfer.effectAllowed = "move"; } });
  nav.addEventListener("dragover", ev => { if ([...ev.dataTransfer.types].includes("text/rbpage")) { ev.preventDefault(); const th = ev.target.closest(".rb-th"); $qa(".rb-th", nav).forEach(x => x.classList.toggle("dropto", x === th)); } });
  nav.addEventListener("drop", ev => { const from = ev.dataTransfer.getData("text/rbpage"); const th = ev.target.closest(".rb-th"); if (from !== "" && th) { ev.preventDefault(); movePage(+from, +th.dataset.pi); } });
  // right panel
  const R = $q("#rb-right");
  R.addEventListener("click", ev => {
    const et = ev.target.closest("[data-etab]"); if (et) { ST.etab = et.dataset.etab; renderRight(); return; }
    const rt = ev.target.closest("[data-rtab]"); if (rt) { ST.rtab = rt.dataset.rtab; renderRight(); return; }
    const sk = ev.target.closest("[data-setk]"); if (sk) { selEls().forEach(e => setPath(e, sk.dataset.setk, isNaN(+sk.dataset.v) || sk.dataset.setk.endsWith("align") || sk.dataset.setk.endsWith("fit") ? sk.dataset.v : +sk.dataset.v)); commit("style"); renderStage(); renderNavSoon(); renderRight(); return; }
    const al = ev.target.closest("[data-align]"); if (al) return alignSel(al.dataset.align);
    const ly = ev.target.closest("[data-layer]"); if (ly) return layer(ly.dataset.layer);
    const ac = ev.target.closest("[data-act]"); if (ac && ac.tagName === "BUTTON") doAct(ac.dataset.act, ac);
  });
  R.addEventListener("mousedown", ev => { const b = ev.target.closest('[data-act^="fmtall:"],[data-act="link"]'); if (b) ev.preventDefault(); });
  R.addEventListener("input", ev => onField(ev, false));
  R.addEventListener("change", ev => onField(ev, true));
  // contextual toolbar
  const ctx = $q("#rb-ctx");
  ctx.addEventListener("mousedown", ev => { if (ev.target.tagName !== "SELECT" && ev.target.tagName !== "INPUT") ev.preventDefault(); });
  ctx.addEventListener("click", ev => { const b = ev.target.closest("button[data-act]"); if (b) doAct(b.dataset.act, b); });
  ctx.addEventListener("input", ev => { if (ev.target.dataset.act === "fcolor") execFmt("foreColor", ev.target.value); });
  ctx.addEventListener("change", ev => { if (ev.target.dataset.act === "field" && ev.target.value) { insertFieldAtCaret(ev.target.value); ev.target.value = ""; } });
  // top bar
  const top = $q("#rb-top");
  top.addEventListener("click", ev => { const b = ev.target.closest("[data-act]"); if (b && !b.disabled) doAct(b.dataset.act, b); });
  top.addEventListener("change", ev => {
    const id = ev.target.id;
    if (id === "rb-name") { ST.doc.name = ev.target.value.trim() || "Untitled report"; commit("name"); renderStage(); }
    if (id === "rb-brand") { const nb = ev.target.value; if (nb) brandStyle(nb).then(st => { if (ST && ST.doc.brand === nb && applyBrandStyle(ST.doc, st)) { commit("brand header/footer"); renderStage(); renderNavSoon(); renderRight(); toast(`Using ${brandName(nb)}'s header and footer (Ctrl+Z to undo)`, 4000); } });
      ST.doc.brand = ev.target.value; if (ST.doc.brand) try { setCurBrand(ST.doc.brand); renderBrandNav("builder"); } catch (e) {} const b = SMA.brands.find(x => x.id === ST.doc.brand); if (b && !ST.doc.client) ST.doc.client = b.name; MODELS.clear(); commit("brand"); ensureData(ST.doc).then(() => { renderAll(); }); }
    if (id === "rb-preset") setPeriod(ev.target.value === "custom" ? { preset: "custom", from: rbPeriod(ST.doc).from, to: rbPeriod(ST.doc).to } : { preset: ev.target.value });
    // custom dates apply with the Apply button (no half-typed dates)
    if (id === "rb-zoomsel") { if (ev.target.value === "fit") { ST.fit = true; ST.zoom = fitZoom(); } else { ST.fit = false; ST.zoom = +ev.target.value || 1; } renderStage(); renderTop(); }
  });
  // stage background: deselect when clicking outside the page
  scroll.addEventListener("pointerdown", ev => { if (!ev.target.closest(".rb-page") && !ev.target.closest("#rb-ctx")) { if (ST.editing) finishEdit(); if (ST.sel.length) { ST.sel = []; drawOverlay(); renderRight(); } } });
  root.addEventListener("click", ev => { const d = ev.target.closest("[data-drawer]"); if (d) openDrawer(d.dataset.drawer); });
  window.removeEventListener("resize", onResize); window.addEventListener("resize", onResize);
  document.removeEventListener("keydown", onKey); document.addEventListener("keydown", onKey);
}
function onResize() { if (ST && ST.step === 2 && ST.fit && $q("#rb-scroll")) { ST.zoom = fitZoom(); renderStage(); } }
function openDrawer(side) { const sh = $q(".rb-shell.ed"); if (!sh) return; sh.classList.toggle("drawer-" + side); sh.classList.remove(side === "left" ? "drawer-right" : "drawer-left"); }
function closeDrawers() { const sh = $q(".rb-shell.ed"); if (sh) sh.classList.remove("drawer-left", "drawer-right"); }
function pickAny(cb) { const i = document.createElement("input"); i.type = "file"; i.accept = "image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm,video/quicktime"; i.onchange = () => i.files[0] && cb(i.files[0]); i.click(); }
function addLib(kind, at) {
  if (kind.startsWith("field:")) {
    const k = kind.slice(6);
    if (ST.editing) return insertFieldAtCaret(k);
    const e = makeEl("field", ST.doc); e.props.html = `{{${k}}}`; e.name = FIELDS.find(f => f[0] === k)[1]; addElement(e, { at }); return;
  }
  addKind(kind, at);
}
function insertFieldAtCaret(k) {
  if (!ST.editing) { const e = selEls()[0]; if (e && e.type === "text") { e.props.html += ` {{${k}}}`; commit("field"); renderStage(); renderNavSoon(); } return; }
  document.execCommand("insertText", false, `{{${k}}}`); fitTextHeight(ST.editing);
}
async function applyTpl(key, how) {
  let pages, period = null;
  try {
    if (key.startsWith("b:")) { const tmp = clone(ST.doc); applyBuiltin(tmp, key.slice(2)); pages = tmp.pages; period = tmp.period; }
    else { const d = await fetchDoc(key.slice(2)); pages = d.pages; pages.forEach(p => { p.id = uid("p"); p.elements.forEach(e => e.id = uid()); }); }
  } catch (e) { return toast(e.message, 5000, true); }
  if (how === "replace") { ST.doc.pages = pages; ST.page = 0; if (period && !ST.doc.period) ST.doc.period = period; }
  else { ST.doc.pages.push(...pages); ST.page = ST.doc.pages.length - pages.length; }
  ST.sel = []; commit("template"); await ensureData(ST.doc); renderAll(); toast(how === "replace" ? "Template applied (Ctrl+Z to undo)" : `${pages.length} page${pages.length > 1 ? "s" : ""} added`);
}
function renamePage(i) { let el = $q(`#rb-nav [data-pi="${i}"] .rb-thl .t`); if (!el || !el.isConnected) { renderNav(); el = $q(`#rb-nav [data-pi="${i}"] .rb-thl .t`); } if (el) renamePageInline(i, el); }
function pageMenu(i, anchor) {
  const m = $q("#rb-pmenu"), r = anchor.getBoundingClientRect();
  m.innerHTML = [["rename", "Rename"], ["dup", "Duplicate"], ["up", "Move up"], ["down", "Move down"], ["portrait", "Portrait"], ["landscape", "Landscape"], ["del", "Delete page"]].map(([k, l]) => `<button type="button" data-pm="${k}">${l}</button>`).join("");
  m.hidden = false; m.style.left = r.right + 6 + "px"; m.style.top = Math.min(innerHeight - 260, r.top) + "px";
  const close = () => { m.hidden = true; document.removeEventListener("pointerdown", out, true); };
  const out = ev => { if (!m.contains(ev.target)) close(); };
  setTimeout(() => document.addEventListener("pointerdown", out, true));
  m.onclick = ev => { const b = ev.target.closest("[data-pm]"); if (!b) return; close(); const k = b.dataset.pm;
    if (k === "rename") renamePage(i); if (k === "dup") insertPage(i + 1, ST.doc.pages[i]); if (k === "del") deletePage(i);
    if (k === "up" && i > 0) movePage(i, i - 1); if (k === "down" && i < ST.doc.pages.length - 1) movePage(i, i + 1);
    if (k === "portrait" || k === "landscape") { ST.doc.pages[i].orientation = k; ST.page = i; commit("orientation"); if (ST.fit) ST.zoom = fitZoom(); renderAll(); } };
}

/* ----- field edits in the right panel ----- */
function onField(ev, final) {
  const t = ev.target, doc = ST.doc;
  let v = t.type === "checkbox" ? t.checked : t.value;
  if (t.type === "number" || t.type === "range") v = t.value === "" ? (t.dataset.k && /override/.test(t.dataset.k) ? "" : 0) : +t.value;
  if (t.type === "range" && t.nextElementSibling) t.nextElementSibling.textContent = t.value;
  if (t.classList.contains("hex") && v && !/^#[0-9a-f]{3,8}$/i.test(v) && v !== "transparent") { if (final) toast("Use a colour like #6739F5", 2500, true); return; }
  if (t.type === "color") { const hx = t.parentElement.querySelector(".hex"); if (hx) hx.value = v; t.parentElement.classList.remove("is-transp"); }
  if (t.dataset.k) {
    const els = selEls(); if (!els.length) return;
    els.forEach(e => { if (e.locked && /^(x|y|w|h|rot)$/.test(t.dataset.k)) return; setPath(e, t.dataset.k, v); });
    if (t.dataset.k.startsWith("props.font") && v) loadGoogleFont(v);
    if (t.dataset.k.startsWith("props.cfg")) { const e = els[0]; if (t.dataset.k === "props.cfg.brand") ensureData(doc).then(() => { renderStage(); renderNavSoon(); }); }
    renderStage(); renderNavSoon();
    if (final) { commit("edit"); if (/cfg\.(mode|source|basis|period|brand|layout|offset|limit|paid|platform|combine|campaign|plevel|adid|q|dim|gmetric)|ratio|^props\.(bgShape|mode)$|cfg\.net$|cfg\.lsec$/.test(t.dataset.k)) renderRight(); }
    return;
  }
  if (t.dataset.pg) { setPath(curPage(), t.dataset.pg, v); renderStage(); renderNavSoon(); if (final) { commit("page"); if (t.dataset.pg === "orientation" && ST.fit) { ST.zoom = fitZoom(); renderStage(); } if (t.dataset.pg === "name") renderNav(); } return; }
  if (t.dataset.d) {
    setPath(doc, t.dataset.d, v);
    if (t.dataset.d === "header.firstPage" && v === "custom" && !doc.header.first) doc.header.first = { text: doc.header.text, height: doc.header.height + 40, bg: doc.header.bg };
    if (t.dataset.d === "theme.font") loadGoogleFont(v);
    if (t.dataset.d === "compare" || t.dataset.d === "excludePaid") MODELS.clear();
    renderStage(); renderNavSoon();
    if (final) { commit("report"); if (/firstPage|page\.|compare|name/.test(t.dataset.d)) { if (ST.fit) ST.zoom = fitZoom(); renderTop(); renderStage(); renderRight(); } }
    return;
  }
  const act = t.dataset.act;
  if (act === "hlevel" && final) { const L = { h1: [32, 700], h2: [24, 700], h3: [18, 600], body: [13, 400], small: [11, 400] }[v]; selEls().forEach(e => { e.props.size = L[0]; e.props.weight = L[1]; }); commit("level"); renderStage(); renderRight(); }
  if (act === "fieldsel" && final && v) { insertFieldAtCaret(v); t.value = ""; }
  if (act === "ratio" && final) { const e = selEls()[0]; e.props.ratio = v; if (v !== "free") { const [a, b] = v.split(":").map(Number); e.h = Math.round(e.w * b / a); } commit("ratio"); renderStage(); renderRight(); }
  if (act === "ytpick" && final && v) { const e = selEls()[0]; e.props.url = "https://www.youtube.com/watch?v=" + v; e.props.thumb = ""; e.props.title = t.options[t.selectedIndex].text; commit("video"); renderStage(); renderRight(); }
  const multi = { pobj: "objs", pcamp: "camps", padset: "adsets", pcol: "cols" }[act];
  if (multi && final) { const e = selEls()[0]; e.props.cfg[multi] = $qa(`[data-act="${act}"]:checked`, $q("#rb-right")).map(x => x.value);
    if (act === "pcamp" && (e.props.cfg.adsets || []).length) e.props.cfg.adsets = [];
    commit("filter"); renderStage(); renderNavSoon(); renderRight(); return; }
  if (act === "pmetric" && final) { const e = selEls()[0]; e.props.cfg.pmetrics = $qa('[data-act="pmetric"]:checked', $q("#rb-right")).map(x => x.value); commit("metrics"); renderStage(); }
  if (act === "tnet" && final) { const e = selEls()[0]; e.props.cfg.nets = $qa('[data-act="tnet"]:checked', $q("#rb-right")).map(x => x.value); commit("platforms"); renderStage(); renderNavSoon(); renderRight(); return; }
  if (act === "tmetric" && final) { const e = selEls()[0]; e.props.cfg.metrics = $qa('[data-act="tmetric"]:checked', $q("#rb-right")).map(x => x.value); commit("columns"); renderStage(); }
  if (act === "wperiod" && final) { const e = selEls()[0]; e.props.cfg.period = v === "report" ? null : v === "custom" ? { preset: "custom", from: rbPeriod(doc).from, to: rbPeriod(doc).to } : { preset: v }; commit("period"); renderStage(); renderRight(); }
  if ((act === "wfrom" || act === "wto") && final) { const e = selEls()[0], p = e.props.cfg.period; p[act === "wfrom" ? "from" : "to"] = v; commit("period"); renderStage(); }
  if (act === "lockchk" && final) { selEls().forEach(e => e.locked = v); commit("lock"); renderStage(); }
  if (act === "hidechk" && final) { selEls().forEach(e => e.hidden = v); commit("hide"); renderStage(); renderNavSoon(); }
  if (act === "snapchk") ST.snap = v;
  if (act === "gridchk") { ST.showGrid = v; renderStage(); }
  if (act === "gridsize" && final) { ST.grid = clamp(+v || 0, 0, 64); renderStage(); }
  if (t.dataset.hfpage != null && final) { const i = +t.dataset.hfpage, kd = t.dataset.hfkind || "both"; if (kd !== "footer") doc.pages[i].header = v ? "show" : "hide"; if (kd !== "header") doc.pages[i].footer = v ? "show" : "hide"; commit("hf pages"); renderStage(); renderNavSoon(); }
}

/* ----- actions ----- */
async function doAct(a, btn) {
  const doc = ST.doc;
  if (a.startsWith("fmt:")) return execFmt(a.slice(4));
  if (a.startsWith("fmtall:")) { if (!ST.editing) { const e = selEls()[0]; if (e && e.type === "text") { startEdit(e.id); setTimeout(() => { document.execCommand("selectAll"); execFmt(a.slice(7)); }, 30); } return; } return execFmt(a.slice(7)); }
  if (a.startsWith("prev:")) { ST.pmode = a.slice(5); await saveDoc(true); location.hash = `builder-${ST.rid}-preview`; return; }
  if (a.startsWith("exp:")) { $q("#rb-genmenu").hidden = true; try { await exportReport(a.slice(4)); } catch (e) { toast(e.message || String(e), 7000, true); } return; }
  switch (a) {
    case "undo": return undo();
    case "redo": return redo();
    case "zin": ST.fit = false; ST.zoom = clamp(Math.round((ST.zoom + .1) * 10) / 10, .25, 3); renderStage(); return renderTop();
    case "zout": ST.fit = false; ST.zoom = clamp(Math.round((ST.zoom - .1) * 10) / 10, .25, 3); renderStage(); return renderTop();
    case "save": { const ok = await saveDoc(true); toast(ok ? "Draft saved" : "Could not save: " + ST.saveErr, ok ? 2500 : 6000, !ok); return; }
    case "savetpl": return saveAsTemplate();
    case "generate": { const ok = await saveDoc(true); if (ok) { ST.pmode = "desktop"; location.hash = `builder-${ST.rid}-preview`; } else toast("Could not save: " + ST.saveErr, 6000, true); return; }
    case "rapply": { const f = $q("#rb-from").value, t = $q("#rb-to").value; if (!f || !t || f > t) return toast("Choose a start date on or before the end date", 3000, true);
      if ((new Date(t) - new Date(f)) / 864e5 > 730) return toast("Choose a range of up to 2 years", 3000, true); return setPeriod({ preset: "custom", from: f, to: t }); }
    case "genmenu": { const m = $q("#rb-genmenu"); m.hidden = !m.hidden; return; }
    case "edit": { const e = selEls()[0]; if (e) startEdit(e.id); return; }
    case "done": return finishEdit();
    case "link": { const u = prompt("Link address (https://…)", "https://"); if (!u || !/^(https?:|mailto:)/i.test(u)) return; if (ST.editing) execFmt("createLink", u); else { selEls().forEach(e => e.link = u); commit("link"); renderRight(); } return; }
    case "replace": { const e = selEls()[0]; if (e) pickFile(e.type === "video" ? "video" : "image", f => uploadInto(e.id, f)); return; }
    case "upvideo": { const e = selEls()[0]; if (e) pickFile("video", f => uploadInto(e.id, f)); return; }
    case "upthumb": { const e = selEls()[0]; if (e) pickFile("image", async f => { toast("Uploading thumbnail…", 30000); try { const r = await uploadFile(f); e.props.thumb = r.src; commit("thumb"); renderStage(); renderRight(); toast("Thumbnail updated"); } catch (err) { toast(err.message, 6000, true); } }); return; }
    case "clearvideo": { const e = selEls()[0]; if (e) { e.props.src = ""; commit("video"); renderRight(); } return; }
    case "brandlogo": { const e = selEls()[0], b = SMA.brands.find(x => x.id === doc.brand); if (e && b) { e.props.src = logoUrl(b); e.props.fit = "contain"; commit("logo"); renderStage(); renderRight(); } return; }
    case "data": ST.etab = "content"; renderRight(); return openDrawer("right");
    case "dup": return dupSel();
    case "copy": return copySel();
    case "del": return delSel();
    case "front": return layer("up");
    case "rot90": { const els = selEls(); if (!els.length || els.every(e => e.locked)) return; els.forEach(e => setRot([e], rotOf(e) + 90)); commit("rotate"); renderStage(); renderNavSoon(); return renderRight(); }
    case "flipH": case "flipV": { const els = selEls().filter(e => !e.locked); if (!els.length) return; els.forEach(e => { e[a] = !e[a]; }); commit("flip"); renderStage(); renderNavSoon(); return renderRight(); }
    case "rot0": { const els = selEls(); setRot(els, 0); commit("rotate"); renderStage(); renderNavSoon(); return renderRight(); }
    case "rotm90": { const els = selEls(); els.forEach(e => setRot([e], rotOf(e) - 90)); commit("rotate"); renderStage(); renderNavSoon(); return renderRight(); }
    case "back": return layer("down");
    case "group": return groupSel(true);
    case "ungroup": return groupSel(false);
    case "lock": return lockSel();
    case "alignmenu": ST.etab = "layout"; renderRight(); return openDrawer("right");
    case "overflow": return moveOverflow();
    case "addpage": return insertPage(ST.page + 1);
    case "duppage": return insertPage(ST.page + 1, curPage());
    case "delpage": if (btn.dataset.arm !== "1") { btn.dataset.arm = "1"; btn.textContent = "Click again to delete"; return; } return deletePage(ST.page);
    case "pgbg": return pickFile("image", async f => { toast("Uploading…", 30000); try { const r = await uploadFile(f); curPage().bgImage = r.src; commit("bg"); renderStage(); renderNavSoon(); renderRight(); toast("Background set"); } catch (e) { toast(e.message, 6000, true); } });
    case "pgbgclear": curPage().bgImage = ""; commit("bg"); renderStage(); renderNavSoon(); return renderRight();
    case "hfall": doc.pages.forEach(p => { p.header = "inherit"; p.footer = "inherit"; }); commit("hf"); renderStage(); renderNavSoon(); return renderRight();
    case "hfall:header": case "hfall:footer": { const kd = a.slice(6); doc.pages.forEach(p => { p[kd] = "inherit"; }); commit(kd); renderStage(); renderNavSoon(); return renderRight(); }
    case "bsave:header": case "bsave:footer": case "bload:header": case "bload:footer": case "bdel:header": case "bdel:footer": {
      const [op, part] = a.split(":"), bid = doc.brand, bn = brandName(bid);
      if (!bid) return toast("Choose the report's brand first (top bar)", 4000, true);
      try {
        if (op === "bsave") { BSTYLE[bid] = (await smaApi(`/rb/brandstyle/${bid}`, { method: "PUT", body: JSON.stringify({ part, value: doc[part] }) })).style; toast(`Saved as ${bn}'s ${part}: new ${bn} reports start with it`, 4500); }
        else if (op === "bdel") { BSTYLE[bid] = (await smaApi(`/rb/brandstyle/${bid}`, { method: "PUT", body: JSON.stringify({ part, value: null }) })).style; toast(`${bn}'s saved ${part} removed`); }
        else { const st = await brandStyle(bid, true); if (!st[part]) return toast(`${bn} has no saved ${part} yet`, 3500, true); doc[part] = Object.assign({}, doc[part], clone(st[part])); commit(part); renderStage(); renderNavSoon(); toast(`${bn}'s ${part} applied`); }
      } catch (e) { toast(e.message, 5000, true); }
      return renderRight();
    }
    case "hl:up": case "hl2:up": { const url = await pickLogo().catch(() => null); if (!url) return; doc.header[a.startsWith("hl2") ? "logo2" : "logo"] = url; if (a.startsWith("hl2")) doc.header.agencyLogo = true; else doc.header.clientLogo = true; commit("header logo"); renderStage(); renderNavSoon(); return renderRight(); }
    case "fl:up": case "fl:brand": { const url = a === "fl:brand" ? brandLogoFor(doc.brand) : await pickLogo().catch(() => null); if (!url) return; doc.footer.logo = url; commit("footer logo"); renderStage(); renderNavSoon(); return renderRight(); }
    case "pc:cover": case "pc:pic": { const e = selEls()[0]; if (!e) return; const url = await pickLogo().catch(() => null); if (!url) return; e.props.cfg[a === "pc:cover" ? "coverImg" : "picImg"] = url; commit("page preview image"); renderStage(); return renderRight(); }
    case "pc:live": { const e = selEls()[0], b = e && brandOf(doc, e.props.cfg); if (!b) return; toast("Reading the live page…", 30000);
      try { await pageEnsure(b, [e.props.cfg.net || "facebook"], true); toast("Updated from the live page"); renderStage(); renderNavSoon(); }
      catch (err) { toast(err.message || String(err), 6000, true); } return; }
    case "aud:save": case "aud:clear": { const e = selEls()[0], b = e && brandOf(doc, e.props.cfg); if (!b) return;
      const net = AUD_NETS.some(x => x[0] === e.props.cfg.net) ? e.props.cfg.net : "instagram", Pp = rbPeriod(doc, e.props.cfg.period), mon = (Pp.allDays[Pp.allDays.length - 1] || localDay(new Date())).slice(0, 7);
      let value = null;
      if (a === "aud:save") { value = { age: {} }; $qa("#rb-right [data-aud-age]").forEach(i => { const [ag, ix] = i.dataset.audAge.split("|"); value.age[ag] = value.age[ag] || ["", ""]; value.age[ag][+ix] = i.value.trim(); });
        $qa("#rb-right [data-aud]").forEach(t => { value[t.dataset.aud] = t.value.split(/\n/).map(l => { const m = l.trim().match(/^(.*?)[,\t]\s*([\d.]+)\s*%?$/); return m ? [m[1].trim(), m[2]] : null; }).filter(Boolean); }); }
      try { const r = await smaApi(`/brands/${b.id}/audience/manual`, { method: "POST", body: JSON.stringify({ net, month: mon, value }) });
        (SMA.extra[b.id] = SMA.extra[b.id] || {}).audience_manual = r.audience_manual || {}; toast(a === "aud:save" ? "Audience saved" : "Typed audience removed"); renderStage(); renderNavSoon(); renderRight(); }
      catch (err) { toast(err.message || String(err), 6000, true); } return; }
    case "pc:reset": { const e = selEls()[0]; if (!e) return; e.props.cfg.coverImg = ""; e.props.cfg.picImg = ""; commit("page preview image"); renderStage(); return renderRight(); }
    case "fl:clear": { delete doc.footer.logo; commit("footer logo"); renderStage(); renderNavSoon(); return renderRight(); }
    case "hl:clear": case "hl2:clear": { delete doc.header[a.startsWith("hl2") ? "logo2" : "logo"]; commit("header logo"); renderStage(); renderNavSoon(); return renderRight(); }
    case "clearfmt": {
      if (ST.editing) {   // while typing: clear just the selected words, or the whole box when nothing is selected
        const sel = window.getSelection(), node = $q(`#rb-stage-host .rb-el[data-id="${ST.editing}"] .rb-txt`);
        if (sel && !sel.isCollapsed && node && node.contains(sel.anchorNode)) { execFmt("removeFormat"); toast("Formatting cleared from the selected text"); return; }
        finishEdit();
      }
      selEls().filter(e => e.type === "text").forEach(e => { e.props.html = stripTextStyles(e.props.html); });
      commit("clear formatting"); renderStage(); renderNavSoon(); renderRight(); toast("Formatting cleared: the text now follows this box's font, size and colour"); return;
    }
    case "pcolw0": { const e = selEls()[0]; if (e) { e.props.cfg.colw = {}; commit("columns"); renderStage(); renderRight(); } return; }
    case "postpages": {   // continue a Monthly posts list on new pages
      const e = selEls()[0]; if (!e || e.props.kind !== "postlist") return;
      const c = e.props.cfg, n = postList(doc, c).length, per = Math.max(1, +c.limit || 9);
      let from = (+c.offset || 0) + per, at = ST.page + 1, added = 0;
      while (from < n && added < 40) {
        const pg = newPage(curPage().name.replace(/ \(cont\.\)( \d+)?$/, "") + " (cont.)" + (added ? " " + (added + 1) : ""));
        pg.orientation = curPage().orientation; pg.bg = curPage().bg;
        const cp = clone(e); cp.id = uid(); cp.group = ""; cp.props.cfg.offset = from; pg.elements.push(cp);
        doc.pages.splice(at, 0, pg); at++; from += per; added++;
      }
      commit("post pages"); renderAll(); toast(`${added} page${added === 1 ? "" : "s"} added`); return;
    }
    case "mvpage": case "cppage": { const s = $q("#rb-mvpage"); if (s) moveToPage(+s.value, a === "cppage"); return; }
  }
}

/* ----- keyboard ----- */
function onKey(ev) {
  if (!ST || ST.step !== 2 || current() !== "builder" || !$q("#rb-stage-host")) return;
  const t = ev.target, typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
  const mod = ev.ctrlKey || ev.metaKey, k = ev.key.toLowerCase();
  if (ev.key === "Escape") { if (ST.editing) finishEdit(); else if (ST.sel.length) { ST.sel = []; drawOverlay(); renderRight(); } closeDrawers(); return; }
  if (mod && k === "s") { ev.preventDefault(); doAct("save"); return; }
  if (typing) return;
  if (mod && k === "z" && !ev.shiftKey) { ev.preventDefault(); undo(); return; }
  if (mod && (k === "y" || (k === "z" && ev.shiftKey))) { ev.preventDefault(); redo(); return; }
  if (mod && k === "c") { copySel(); return; }
  if (mod && k === "x") { copySel(true); return; }
  if (mod && k === "v") { ev.preventDefault(); paste(); return; }
  if (mod && k === "d") { ev.preventDefault(); dupSel(); return; }
  if (mod && k === "a") { ev.preventDefault(); ST.sel = curPage().elements.map(e => e.id); drawOverlay(); renderRight(); return; }
  if (mod && k === "g") { ev.preventDefault(); groupSel(!ev.shiftKey); return; }
  if (k === "delete" || k === "backspace") { if (ST.sel.length) { ev.preventDefault(); delSel(); } return; }
  if (k === "enter" && ST.sel.length === 1) { const e = selEls()[0]; if (e.type === "text") { ev.preventDefault(); startEdit(e.id); } return; }
  const arrows = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] };
  if (arrows[k] && ST.sel.length) { ev.preventDefault(); const s = ev.shiftKey ? 10 : 1; nudge(arrows[k][0] * s, arrows[k][1] * s); }
}

window.addEventListener("beforeunload", ev => { if (ST && ST.dirty) { saveDoc(); ev.preventDefault(); ev.returnValue = ""; } });
window.RBX = { render: rbRender };

})();

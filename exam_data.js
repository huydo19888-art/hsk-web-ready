// Bộ đề thi HSK (nhóm sẵn theo HSK 1 → HSK 6)
// - HSK 2: 12 đề thi thật đã tải sẵn PDF + MP3 (từ trungtamtiengtrung.edu.vn)
// - HSK 1–6: 180 đề thi tham khảo từ STUDY4 (study4.com không cung cấp file PDF/MP3 tải về;
//   khi bấm mở làm bài trực tuyến cần đăng nhập tài khoản STUDY4 của bạn).
window.HSK_EXAMS_BY_LEVEL = {
  "HSK 1": [
    ...[1,2,3,4,5,6].map((n, i) => ({
      level: "HSK 1",
      title: `[New 3.0] HSK 1 sample test ${n}`,
      meta: "35 phút · 2 phần thi · 40 câu hỏi · STUDY4",
      study4Url: `https://study4.com/tests/${[7085,7086,7176,7177,7178,7179][i]}/new-30-hsk-1-sample-test-${n}/`,
      source: "study4"
    })),
    ...Array.from({ length: 12 }, (_, i) => {
      const n = i + 1;
      return {
        level: "HSK 1",
        title: `HSK 1 Practice test ${n}`,
        meta: "35 phút · 2 phần thi · 40 câu hỏi · STUDY4",
        study4Url: `https://study4.com/tests/${4904 + n}/hsk-1-practice-test-${n}/`,
        source: "study4"
      };
    })
  ],
  "HSK 2": [
    {
      "num": 1,
      "level": "HSK 2",
      "title": "Đề thi HSK 2 — Đề số 01",
      "driveUrl": "https://drive.google.com/drive/folders/15prZyV2b27fmCvTLQU1ey64zD9eENCnF",
      "pdf": "exams/HSK2/De_01/de_01.pdf",
      "audio": "exams/HSK2/De_01/de_01.mp3",
      "source": "local"
    },
    {
      "num": 2,
      "level": "HSK 2",
      "title": "Đề thi HSK 2 — Đề số 02",
      "driveUrl": "https://drive.google.com/drive/folders/1MBkn2EE8AK-K13grC1uYmScHCZ5Rd-sJ",
      "pdf": "exams/HSK2/De_02/de_02.pdf",
      "audio": "exams/HSK2/De_02/de_02.mp3",
      "source": "local"
    },
    {
      "num": 3,
      "level": "HSK 2",
      "title": "Đề thi HSK 2 — Đề số 03",
      "driveUrl": "https://drive.google.com/drive/folders/1o2EWC_fZnehajDoXGZykd1bre41Yafdw",
      "pdf": "exams/HSK2/De_03/de_03.pdf",
      "audio": "exams/HSK2/De_03/de_03.mp3",
      "source": "local"
    },
    {
      "num": 4,
      "level": "HSK 2",
      "title": "Đề thi HSK 2 — Đề số 04",
      "driveUrl": "https://drive.google.com/drive/folders/1SmZ4hx2TuJR5c3In82eaa72U1SdyCdn7",
      "pdf": "exams/HSK2/De_04/de_04.pdf",
      "audio": "exams/HSK2/De_04/de_04.mp3",
      "source": "local"
    },
    {
      "num": 5,
      "level": "HSK 2",
      "title": "Đề thi HSK 2 — Đề số 05",
      "driveUrl": "https://drive.google.com/drive/folders/1Qr6gOfYuTYiCVGl6vjQ-VnvCyI-V8tea",
      "pdf": "exams/HSK2/De_05/de_05.pdf",
      "audio": "exams/HSK2/De_05/de_05.mp3",
      "source": "local"
    },
    {
      "num": 6,
      "level": "HSK 2",
      "title": "Đề thi HSK 2 — Đề số 06",
      "driveUrl": "https://drive.google.com/drive/folders/1nnuz-IXqPwMdxT5dog45qMYNTBlIohCL",
      "pdf": "exams/HSK2/De_06/de_06.pdf",
      "audio": "exams/HSK2/De_06/de_06.mp3",
      "source": "local"
    },
    {
      "num": 7,
      "level": "HSK 2",
      "title": "Đề thi HSK 2 — Đề số 07",
      "driveUrl": "https://drive.google.com/drive/folders/1PpN1hbXSvPRIwTJ-jXPpbIO53pLibXLH",
      "pdf": "exams/HSK2/De_07/de_07.pdf",
      "audio": "exams/HSK2/De_07/de_07.mp3",
      "source": "local"
    },
    {
      "num": 8,
      "level": "HSK 2",
      "title": "Đề thi HSK 2 — Đề số 08",
      "driveUrl": "https://drive.google.com/drive/folders/1nTABebqeDsQ_b3NZcc9gf9i3ieaTg1t7",
      "pdf": "exams/HSK2/De_08/de_08.pdf",
      "audio": "exams/HSK2/De_08/de_08.mp3",
      "source": "local"
    },
    {
      "num": 9,
      "level": "HSK 2",
      "title": "Đề thi HSK 2 — Đề số 09",
      "driveUrl": "https://drive.google.com/drive/folders/1S7jozMJbR5not7ZrmZg562PVZDXGOoEI",
      "pdf": "exams/HSK2/De_09/de_09.pdf",
      "audio": "exams/HSK2/De_09/de_09.mp3",
      "source": "local"
    },
    {
      "num": 10,
      "level": "HSK 2",
      "title": "Đề thi HSK 2 — Đề số 10",
      "driveUrl": "https://drive.google.com/drive/folders/1tvgyfwq486u8-RMjeWAZfYgdpEuTw1cb",
      "pdf": "exams/HSK2/De_10/de_10.pdf",
      "audio": "exams/HSK2/De_10/de_10.mp3",
      "source": "local"
    },
    {
      "num": 11,
      "level": "HSK 2",
      "title": "Đề thi HSK 2 — Đề số 11",
      "driveUrl": "https://drive.google.com/drive/folders/1KfTuQFrwaVLMVTTbWutsawjth3Naktia",
      "pdf": "exams/HSK2/De_11/de_11.pdf",
      "audio": "exams/HSK2/De_11/de_11.mp3",
      "source": "local"
    },
    {
      "num": 12,
      "level": "HSK 2",
      "title": "Đề thi HSK 2 — Đề số 12",
      "driveUrl": "https://drive.google.com/drive/folders/1XgIPNkDtBn7GVFEX7EmQlFmuUJaNVPfj",
      "pdf": "exams/HSK2/De_12/de_12.pdf",
      "audio": "exams/HSK2/De_12/de_12.mp3",
      "source": "local"
    },
    ...[1,2,3,4,5,6].map((n, i) => ({
      level: "HSK 2",
      title: `[New 3.0] HSK 2 sample test ${n}`,
      meta: "55 phút · 3 phần thi · 60 câu hỏi · STUDY4",
      study4Url: `https://study4.com/tests/${[7087,7088,7180,7181,7182,7183][i]}/new-30-hsk-2-sample-test-${n}/`,
      source: "study4"
    })),
    ...Array.from({ length: 10 }, (_, i) => {
      const n = i + 1;
      return {
        level: "HSK 2",
        title: `HSK 2 Practice test ${n}`,
        meta: "50 phút · 2 phần thi · 60 câu hỏi · STUDY4",
        study4Url: `https://study4.com/tests/${4916 + n}/hsk-2-practice-test-${n}/`,
        source: "study4"
      };
    })
  ],
  "HSK 3": [
    ...[1,2,3,4,5,6,7,8].map((n, i) => ({
      level: "HSK 3",
      title: `[New 3.0] HSK 3 sample test ${n}`,
      meta: "78 phút · 3 phần thi · 70 câu hỏi · STUDY4",
      study4Url: `https://study4.com/tests/${[7089,7090,7184,7185,7186,7187,7188,7189][i]}/new-30-hsk-3-sample-test-${n}/`,
      source: "study4"
    })),
    ...Array.from({ length: 25 }, (_, i) => {
      const n = i + 1;
      return {
        level: "HSK 3",
        title: `HSK 3 Practice test ${n}`,
        meta: "85 phút · 3 phần thi · 80 câu hỏi · STUDY4",
        study4Url: `https://study4.com/tests/${4926 + n}/hsk-3-practice-test-${n}/`,
        source: "study4"
      };
    })
  ],
  "HSK 4": [
    ...[1,2,3,4,5,6,7].map((n, i) => ({
      level: "HSK 4",
      title: `[New 3.0] HSK 4 sample test ${n}`,
      meta: "80 phút · 3 phần thi · 70 câu hỏi · STUDY4",
      study4Url: `https://study4.com/tests/${[7077,7078,7076,7167,7168,7169,7166][i]}/new-30-hsk-4-sample-test-${n}/`,
      source: "study4"
    })),
    ...Array.from({ length: 25 }, (_, i) => {
      const n = i + 1;
      return {
        level: "HSK 4",
        title: `HSK 4 Practice test ${n}`,
        meta: "100 phút · 3 phần thi · 100 câu hỏi · STUDY4",
        study4Url: `https://study4.com/tests/${4951 + n}/hsk-4-practice-test-${n}/`,
        source: "study4"
      };
    }),
    ...Array.from({ length: 10 }, (_, i) => {
      const n = i + 1;
      return {
        level: "HSK 4",
        title: `HSK 4 Advanced test ${n}`,
        meta: "100 phút · 3 phần thi · 100 câu hỏi · STUDY4",
        study4Url: `https://study4.com/tests/${6742 + n}/hsk-4-advanced-test-${n}/`,
        source: "study4"
      };
    })
  ],
  "HSK 5": [
    ...[1,2,3,4,5,6].map((n, i) => ({
      level: "HSK 5",
      title: `[New 3.0] HSK 5 sample test ${n}`,
      meta: "105 phút · 3 phần thi · 72 câu hỏi · STUDY4",
      study4Url: `https://study4.com/tests/${[7080,7081,7079,7171,7172,7170][i]}/new-30-hsk-5-sample-test-${n}/`,
      source: "study4"
    })),
    ...Array.from({ length: 25 }, (_, i) => {
      const n = i + 1;
      return {
        level: "HSK 5",
        title: `HSK 5 Practice test ${n}`,
        meta: "120 phút · 3 phần thi · 100 câu hỏi · STUDY4",
        study4Url: `https://study4.com/tests/${4976 + n}/hsk-5-practice-test-${n}/`,
        source: "study4"
      };
    }),
    ...Array.from({ length: 9 }, (_, i) => {
      const n = i + 1;
      return {
        level: "HSK 5",
        title: `HSK 5 Advanced test ${n}`,
        meta: "120 phút · 3 phần thi · 100 câu hỏi · STUDY4",
        study4Url: `https://study4.com/tests/${6752 + n}/hsk-5-advanced-test-${n}/`,
        source: "study4"
      };
    })
  ],
  "HSK 6": [
    ...[1,2,3,4,5,6].map((n, i) => ({
      level: "HSK 6",
      title: `[New 3.0] HSK 6 sample test ${n}`,
      meta: "120 phút · 3 phần thi · 82 câu hỏi · STUDY4",
      study4Url: `https://study4.com/tests/${[7083,7084,7082,7174,7173,7175][i]}/new-30-hsk-6-sample-test-${n}/`,
      source: "study4"
    })),
    ...Array.from({ length: 15 }, (_, i) => {
      const n = i + 1;
      return {
        level: "HSK 6",
        title: `HSK 6 Practice test ${n}`,
        meta: "135 phút · 3 phần thi · 101 câu hỏi · STUDY4",
        study4Url: `https://study4.com/tests/${5001 + n}/hsk-6-practice-test-${n}/`,
        source: "study4"
      };
    }),
    ...Array.from({ length: 10 }, (_, i) => {
      const n = i + 1;
      return {
        level: "HSK 6",
        title: `HSK 6 Advanced test ${n}`,
        meta: "135 phút · 3 phần thi · 101 câu hỏi · STUDY4",
        study4Url: `https://study4.com/tests/${6781 + n}/hsk-6-advanced-test-${n}/`,
        source: "study4"
      };
    })
  ]
};

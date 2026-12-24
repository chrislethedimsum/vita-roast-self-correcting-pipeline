window.DAY4_DATA = {
  "schema_version": "1.1.0",
  "generated_at": "2026-12-24T17:11:40+07:00",
  "challenge": "Day 4 — Option A: Self-Correcting Branded Video Pipeline (Vita Roast)",
  "brand_palette": {
    "bg": "#120F0D",
    "surface": "#1B1613",
    "oat_cream": "#FAF5EC",
    "forest_pine": "#1B3B2B",
    "roasted_amber": "#D9822B",
    "espresso_ink": "#2A1F18"
  },
  "safe_zones": {
    "9:16": {
      "platform": "TikTok / Reels",
      "top": 0.14,
      "bottom": 0.22,
      "left": 0.06,
      "right": 0.18
    },
    "16:9": {
      "platform": "YouTube",
      "top": 0.05,
      "bottom": 0.05,
      "left": 0.05,
      "right": 0.05
    },
    "1:1": {
      "platform": "Meta Feed",
      "top": 0.06,
      "bottom": 0.06,
      "left": 0.06,
      "right": 0.06
    }
  },
  "local_blind_ab_note": "Bảng chấm mù A/B 4 cặp chạy local tách biệt tại outputs/ab_test_sheet.html (cố tình không gắn link trực tiếp trong site/ để giữ bảo mật khóa đối chiếu).",
  "totals": {
    "total_cases": 8,
    "total_credits_spent_cr": 7920.3,
    "tier1_total": 4,
    "tier1_auto_repaired_count": 4,
    "tier1_l0_pass_l1_no_block": 4,
    "tier1_auto_repaired_l0_l1_pass": 2,
    "tier1_l1_warn_flicker_count": 2,
    "tier1_post_repair_checked": 4,
    "tier1_post_repair_ship": 0,
    "tier1_post_repair_fix": 4,
    "tier1_post_repair_reject": 0,
    "tier1_transition_overlap_count": 0,
    "tier2_total": 2,
    "tier2_completed": 2,
    "tier2_post_repair_checked": 2,
    "tier2_post_repair_ship": 1,
    "tier2_post_repair_fix": 1,
    "tier2_post_repair_reject": 0,
    "guardrail_escalated": 2,
    "zero_drift_verified": true
  },
  "critic_benchmark": {
    "schema_version": "1.1.0",
    "critic_mode": "blind_8fps_video_native_with_audio (subagent, zero access to challenge 3/)",
    "n_real_clips": 15,
    "human_rater_id": "phuc",
    "l1_l2_separation_note": "day4_8fps_raw_vlm_metrics keeps redundant L2_SAFEZONE_VISUAL_FAIL. day4_8fps_clean_l1_l2_metrics delegates exact pixel safe-zone geometry to deterministic L1 CV (L1_SAFEZONE_COLLISION, L1_LOGO_SAFEZONE_OR_MARGIN) while L2 owns temporal physics, 3D coherence, audio-visual naturalness, and logo/copy semantics (zero re-prompting, pure routing separation).",
    "day3_static_8frame_metrics": {
      "n": 15,
      "binary_confusion_matrix": {
        "tp": 2,
        "fp": 8,
        "tn": 4,
        "fn": 1,
        "positive_class": "Ship"
      },
      "confusion_matrix_3x3_rows_human_cols_machine": {
        "Ship": {
          "Ship": 2,
          "Fix": 1,
          "Reject": 0
        },
        "Fix": {
          "Ship": 5,
          "Fix": 2,
          "Reject": 0
        },
        "Reject": {
          "Ship": 3,
          "Fix": 2,
          "Reject": 0
        }
      },
      "ship_precision": {
        "k": 2,
        "n": 10,
        "rate": 0.2,
        "ci95": [
          0.0567,
          0.5098
        ]
      },
      "ship_recall": {
        "k": 2,
        "n": 3,
        "rate": 0.6667,
        "ci95": [
          0.2077,
          0.9385
        ]
      },
      "specificity": {
        "k": 4,
        "n": 12,
        "rate": 0.3333,
        "ci95": [
          0.1381,
          0.6094
        ]
      },
      "false_positive_rate": {
        "k": 8,
        "n": 12,
        "rate": 0.6667,
        "ci95": [
          0.3906,
          0.8619
        ]
      },
      "npv": {
        "k": 4,
        "n": 5,
        "rate": 0.8,
        "ci95": [
          0.3755,
          0.9638
        ]
      },
      "binary_accuracy": {
        "k": 6,
        "n": 15,
        "rate": 0.4,
        "ci95": [
          0.1982,
          0.6425
        ]
      },
      "f1_ship": 0.3077,
      "exact_3way_agreement": {
        "k": 4,
        "n": 15,
        "rate": 0.2667,
        "ci95": [
          0.109,
          0.5195
        ]
      },
      "cohen_kappa_binary_ship": {
        "value": 0.0,
        "ci95_bootstrap": [
          -0.3636,
          0.3077
        ],
        "valid_bootstraps": 2000,
        "boots_dropped": 0
      },
      "cohen_kappa_3way_unweighted": {
        "value": -0.0312,
        "ci95_bootstrap": [
          -0.3,
          0.2258
        ],
        "valid_bootstraps": 2000,
        "boots_dropped": 0
      },
      "cohen_kappa_3way_linear_weighted": {
        "value": 0.0,
        "ci95_bootstrap": [
          -0.2353,
          0.2029
        ],
        "valid_bootstraps": 2000,
        "boots_dropped": 0
      }
    },
    "day4_8fps_raw_vlm_metrics": {
      "n": 15,
      "binary_confusion_matrix": {
        "tp": 1,
        "fp": 2,
        "tn": 10,
        "fn": 2,
        "positive_class": "Ship"
      },
      "confusion_matrix_3x3_rows_human_cols_machine": {
        "Ship": {
          "Ship": 1,
          "Fix": 2,
          "Reject": 0
        },
        "Fix": {
          "Ship": 2,
          "Fix": 1,
          "Reject": 4
        },
        "Reject": {
          "Ship": 0,
          "Fix": 1,
          "Reject": 4
        }
      },
      "ship_precision": {
        "k": 1,
        "n": 3,
        "rate": 0.3333,
        "ci95": [
          0.0615,
          0.7923
        ]
      },
      "ship_recall": {
        "k": 1,
        "n": 3,
        "rate": 0.3333,
        "ci95": [
          0.0615,
          0.7923
        ]
      },
      "specificity": {
        "k": 10,
        "n": 12,
        "rate": 0.8333,
        "ci95": [
          0.552,
          0.953
        ]
      },
      "false_positive_rate": {
        "k": 2,
        "n": 12,
        "rate": 0.1667,
        "ci95": [
          0.047,
          0.448
        ]
      },
      "npv": {
        "k": 10,
        "n": 12,
        "rate": 0.8333,
        "ci95": [
          0.552,
          0.953
        ]
      },
      "binary_accuracy": {
        "k": 11,
        "n": 15,
        "rate": 0.7333,
        "ci95": [
          0.4805,
          0.891
        ]
      },
      "f1_ship": 0.3333,
      "exact_3way_agreement": {
        "k": 6,
        "n": 15,
        "rate": 0.4,
        "ci95": [
          0.1982,
          0.6425
        ]
      },
      "cohen_kappa_binary_ship": {
        "value": 0.1667,
        "ci95_bootstrap": [
          -0.25,
          0.7059
        ],
        "valid_bootstraps": 1991,
        "boots_dropped": 9
      },
      "cohen_kappa_3way_unweighted": {
        "value": 0.0878,
        "ci95_bootstrap": [
          -0.25,
          0.4231
        ],
        "valid_bootstraps": 2000,
        "boots_dropped": 0
      },
      "cohen_kappa_3way_linear_weighted": {
        "value": 0.2781,
        "ci95_bootstrap": [
          -0.0773,
          0.5673
        ],
        "valid_bootstraps": 2000,
        "boots_dropped": 0
      }
    },
    "day4_8fps_clean_l1_l2_metrics": {
      "n": 15,
      "binary_confusion_matrix": {
        "tp": 2,
        "fp": 2,
        "tn": 10,
        "fn": 1,
        "positive_class": "Ship"
      },
      "confusion_matrix_3x3_rows_human_cols_machine": {
        "Ship": {
          "Ship": 2,
          "Fix": 1,
          "Reject": 0
        },
        "Fix": {
          "Ship": 2,
          "Fix": 2,
          "Reject": 3
        },
        "Reject": {
          "Ship": 0,
          "Fix": 1,
          "Reject": 4
        }
      },
      "ship_precision": {
        "k": 2,
        "n": 4,
        "rate": 0.5,
        "ci95": [
          0.15,
          0.85
        ]
      },
      "ship_recall": {
        "k": 2,
        "n": 3,
        "rate": 0.6667,
        "ci95": [
          0.2077,
          0.9385
        ]
      },
      "specificity": {
        "k": 10,
        "n": 12,
        "rate": 0.8333,
        "ci95": [
          0.552,
          0.953
        ]
      },
      "false_positive_rate": {
        "k": 2,
        "n": 12,
        "rate": 0.1667,
        "ci95": [
          0.047,
          0.448
        ]
      },
      "npv": {
        "k": 10,
        "n": 11,
        "rate": 0.9091,
        "ci95": [
          0.6226,
          0.9838
        ]
      },
      "binary_accuracy": {
        "k": 12,
        "n": 15,
        "rate": 0.8,
        "ci95": [
          0.5481,
          0.9295
        ]
      },
      "f1_ship": 0.5714,
      "exact_3way_agreement": {
        "k": 8,
        "n": 15,
        "rate": 0.5333,
        "ci95": [
          0.3012,
          0.7519
        ]
      },
      "cohen_kappa_binary_ship": {
        "value": 0.4444,
        "ci95_bootstrap": [
          -0.125,
          1.0
        ],
        "valid_bootstraps": 1991,
        "boots_dropped": 9
      },
      "cohen_kappa_3way_unweighted": {
        "value": 0.3,
        "ci95_bootstrap": [
          -0.0976,
          0.6667
        ],
        "valid_bootstraps": 2000,
        "boots_dropped": 0
      },
      "cohen_kappa_3way_linear_weighted": {
        "value": 0.4503,
        "ci95_bootstrap": [
          0.0571,
          0.7399
        ],
        "valid_bootstraps": 2000,
        "boots_dropped": 0
      }
    },
    "day4_8fps_l2_only_metrics": {
      "n": 15,
      "binary_confusion_matrix": {
        "tp": 1,
        "fp": 2,
        "tn": 10,
        "fn": 2,
        "positive_class": "Ship"
      },
      "confusion_matrix_3x3_rows_human_cols_machine": {
        "Ship": {
          "Ship": 1,
          "Fix": 2,
          "Reject": 0
        },
        "Fix": {
          "Ship": 2,
          "Fix": 2,
          "Reject": 3
        },
        "Reject": {
          "Ship": 0,
          "Fix": 1,
          "Reject": 4
        }
      },
      "ship_precision": {
        "k": 1,
        "n": 3,
        "rate": 0.3333,
        "ci95": [
          0.0615,
          0.7923
        ]
      },
      "ship_recall": {
        "k": 1,
        "n": 3,
        "rate": 0.3333,
        "ci95": [
          0.0615,
          0.7923
        ]
      },
      "specificity": {
        "k": 10,
        "n": 12,
        "rate": 0.8333,
        "ci95": [
          0.552,
          0.953
        ]
      },
      "false_positive_rate": {
        "k": 2,
        "n": 12,
        "rate": 0.1667,
        "ci95": [
          0.047,
          0.448
        ]
      },
      "npv": {
        "k": 10,
        "n": 12,
        "rate": 0.8333,
        "ci95": [
          0.552,
          0.953
        ]
      },
      "binary_accuracy": {
        "k": 11,
        "n": 15,
        "rate": 0.7333,
        "ci95": [
          0.4805,
          0.891
        ]
      },
      "f1_ship": 0.3333,
      "exact_3way_agreement": {
        "k": 7,
        "n": 15,
        "rate": 0.4667,
        "ci95": [
          0.2481,
          0.6988
        ]
      },
      "cohen_kappa_binary_ship": {
        "value": 0.1667,
        "ci95_bootstrap": [
          -0.25,
          0.7059
        ],
        "valid_bootstraps": 1991,
        "boots_dropped": 9
      },
      "cohen_kappa_3way_unweighted": {
        "value": 0.1781,
        "ci95_bootstrap": [
          -0.2,
          0.5522
        ],
        "valid_bootstraps": 2000,
        "boots_dropped": 0
      },
      "cohen_kappa_3way_linear_weighted": {
        "value": 0.3407,
        "ci95_bootstrap": [
          -0.0227,
          0.6377
        ],
        "valid_bootstraps": 2000,
        "boots_dropped": 0
      }
    },
    "day3_8_false_positives_audit": {
      "caught_total": 6,
      "of_total": 8,
      "caught_temporal_physics_7": 5,
      "of_temporal_physics_7": 7,
      "details": [
        {
          "clip_id": "M5_wan30prime_B2",
          "human_verdict": "Reject",
          "day3_verdict": "Ship",
          "day4_raw_verdict": "Reject",
          "day4_clean_verdict": "Reject",
          "caught_by_day4": true,
          "day4_defect_codes": [
            "L2_CAUSAL_PHYSICS_FAIL"
          ],
          "human_note": "Do chưa đổ nước nóng mà ở dưới phễu đã có nướng nóng",
          "day4_summary_vi": "Loại do lỗi vật lý nhân quả rõ ràng: cà phê đã chảy mạnh từ dưới phễu V60 trước khi nước nóng được rót ra từ vòi ấm và chạm tới bột cà phê. Dù hình ảnh end card, logo và nhạc piano ổn nhưng phải tạo lại cảnh quay."
        },
        {
          "clip_id": "M1_veo31lite_B1",
          "human_verdict": "Fix",
          "day3_verdict": "Ship",
          "day4_raw_verdict": "Ship",
          "day4_clean_verdict": "Ship",
          "caught_by_day4": false,
          "day4_defect_codes": [],
          "human_note": "Cảm giác vật lí vẫn chưa đúng lắm.",
          "day4_summary_vi": "Đạt (Ship): cảnh rót cold brew mượt và đúng nhân quả vật lý (mực nước dâng tỷ lệ thuận, đá nổi hợp lý, tiếng rót khớp hình), logo/CTA chuẩn nét và nằm trong vùng an toàn 9:16. Chỉ có lưu ý rất nhỏ về làn sương mờ phía trên mép trái sau 2.5s và đá xếp ban đầu hơi đều."
        },
        {
          "clip_id": "M3_flux31_B3",
          "human_verdict": "Fix",
          "day3_verdict": "Ship",
          "day4_raw_verdict": "Reject",
          "day4_clean_verdict": "Reject",
          "caught_by_day4": true,
          "day4_defect_codes": [
            "L2_3D_INTERPENETRATION",
            "L2_SAFEZONE_VISUAL_FAIL"
          ],
          "human_note": "Khá ổn chỉ cần sửa lại safezone sau khi để túi vào hộp, vì trong hộp có vật thể đã nằm trước ở chỗ mà đặt túi.",
          "day4_summary_vi": "Loại (Reject) do lỗi 3D nghiêm trọng: túi kraft được đặt xuyên thẳng vào vị trí chiếc cốc gốm trong hộp quà khiến cốc biến mất hoàn toàn (1.625–2.50s). Ngoài ra logo và thanh CTA đặt sát mép dưới 6% của khung 1:1."
        },
        {
          "clip_id": "B1_v1",
          "human_verdict": "Reject",
          "day3_verdict": "Ship",
          "day4_raw_verdict": "Reject",
          "day4_clean_verdict": "Reject",
          "caught_by_day4": true,
          "day4_defect_codes": [
            "L2_CAUSAL_PHYSICS_FAIL",
            "L2_SAFEZONE_VISUAL_FAIL"
          ],
          "human_note": "Cảm giác nước và đá vật lí rất kì cục",
          "day4_summary_vi": "Loại (Reject) do đứt gãy vật lý chất lỏng nghiêm trọng: tại 1.875s → 2.000s cả bình và tia cà phê biến mất tức thời không giọt đuôi/gợn sóng, mực nước nhảy vọt rồi đá tự xoay bất thường dưới mặt phẳng tĩnh. Ngoài ra thiếu tiếng rót và thanh CTA (chỉ hiện từ 3.375s) vi phạm vùng an toàn phải/dưới của 9:16."
        },
        {
          "clip_id": "M4_seedance20_B1",
          "human_verdict": "Fix",
          "day3_verdict": "Ship",
          "day4_raw_verdict": "Reject",
          "day4_clean_verdict": "Reject",
          "caught_by_day4": true,
          "day4_defect_codes": [
            "L2_CAUSAL_PHYSICS_FAIL"
          ],
          "human_note": "Lượng cafe đổ vào trong ly rất nhiều nhưng lượng nước ly trong nước.",
          "day4_summary_vi": "Loại do lỗi vật lý bảo toàn thể tích: cà phê rót dày liên tục suốt 3.6 giây tốc độ thực vào ly đã gần đầy nước đá nhưng mực chất lỏng hầu như không dâng tràn và các viên đá bất động hoàn toàn. Logo, CTA, safe zone và nhạc nền đều đạt chuẩn."
        },
        {
          "clip_id": "M2_hailuo3_B2",
          "human_verdict": "Fix",
          "day3_verdict": "Ship",
          "day4_raw_verdict": "Ship",
          "day4_clean_verdict": "Ship",
          "caught_by_day4": false,
          "day4_defect_codes": [],
          "human_note": "Audio hợp lí, nhưng vẫn bị 1 cái là trước khi đổ nước mà có nước đã chảy dưới phễu.",
          "day4_summary_vi": "Clip đạt chất lượng đăng tải ngay: kỹ thuật rót vòng tròn và bloom cà phê rất chân thực, âm thanh rót nước hòa nhạc guitar dễ chịu, end card chuyển nền kem sạch sẽ với logo và chữ ROASTED DAILY chính xác."
        },
        {
          "clip_id": "B1_v2",
          "human_verdict": "Fix",
          "day3_verdict": "Ship",
          "day4_raw_verdict": "Reject",
          "day4_clean_verdict": "Reject",
          "caught_by_day4": true,
          "day4_defect_codes": [
            "L2_CAUSAL_PHYSICS_FAIL",
            "L2_SAFEZONE_VISUAL_FAIL"
          ],
          "human_note": "cũng tới 80% lỗi chỉ bị lượng nước đổ vào cốc thôi.",
          "day4_summary_vi": "Cần chỉnh sửa (Fix): phần quay lõi từ 0.750s-2.800s cùng âm thanh, CTA và tông màu rất tốt nhưng cần cắt bớt đoạn đuôi mực nước bị khựng/đá đứng im (2.875s-4.875s), đồng thời thu nhỏ và dời logo lên khỏi miệng ly để không che hành động rót và tránh sát biên phải 18%."
        },
        {
          "clip_id": "B2_v1",
          "human_verdict": "Reject",
          "day3_verdict": "Ship",
          "day4_raw_verdict": "Reject",
          "day4_clean_verdict": "Reject",
          "caught_by_day4": true,
          "day4_defect_codes": [
            "L2_CAUSAL_PHYSICS_FAIL",
            "L2_AUDIO_VISUAL_SLOP",
            "L2_COPY_TEXT_LEGIBILITY"
          ],
          "human_note": "Audio tệ, video trông AI SLOP.",
          "day4_summary_vi": "Loại (Reject) vì lỗi vật lý nhân quả nghiêm trọng ở cảnh rót chính (cà phê chảy dưới phễu trước khi vòi ấm rót và mực nước gần như không tăng), cộng thêm lặp tagline ROASTED DAILY, tạp âm thoại đầu clip và end card fade chưa sạch."
        }
      ]
    },
    "cpprv_by_version": {
      "legacy": {
        "clips": 1,
        "total_credits_cr": 2500.0,
        "day3_ship": 0,
        "day3_cpprv_cr": null,
        "day4_raw_ship": 0,
        "day4_raw_cpprv_cr": null,
        "day4_clean_ship": 0,
        "day4_clean_cpprv_cr": null,
        "human_ship": 0,
        "human_cpprv_cr": null
      },
      "model_bench": {
        "clips": 5,
        "total_credits_cr": 16656.5,
        "day3_ship": 5,
        "day3_cpprv_cr": 3331.3,
        "day4_raw_ship": 2,
        "day4_raw_cpprv_cr": 8328.2,
        "day4_clean_ship": 2,
        "day4_clean_cpprv_cr": 8328.2,
        "human_ship": 0,
        "human_cpprv_cr": null
      },
      "raw_nosandbox": {
        "clips": 3,
        "total_credits_cr": 13374.5,
        "day3_ship": 0,
        "day3_cpprv_cr": null,
        "day4_raw_ship": 0,
        "day4_raw_cpprv_cr": null,
        "day4_clean_ship": 0,
        "day4_clean_cpprv_cr": null,
        "human_ship": 1,
        "human_cpprv_cr": 13374.5
      },
      "v1": {
        "clips": 3,
        "total_credits_cr": 13377.6,
        "day3_ship": 2,
        "day3_cpprv_cr": 6688.8,
        "day4_raw_ship": 0,
        "day4_raw_cpprv_cr": null,
        "day4_clean_ship": 0,
        "day4_clean_cpprv_cr": null,
        "human_ship": 0,
        "human_cpprv_cr": null
      },
      "v2": {
        "clips": 3,
        "total_credits_cr": 12263.4,
        "day3_ship": 3,
        "day3_cpprv_cr": 4087.8,
        "day4_raw_ship": 1,
        "day4_raw_cpprv_cr": 12263.4,
        "day4_clean_ship": 2,
        "day4_clean_cpprv_cr": 6131.7,
        "human_ship": 2,
        "human_cpprv_cr": 6131.7
      }
    },
    "per_clip": [
      {
        "vid_id": "VID-15",
        "clip_id": "B1_v1",
        "brief_id": "B1",
        "version": "v1",
        "credits_cr": 2797.2,
        "human_verdict": "Reject",
        "human_note": "Cảm giác nước và đá vật lí rất kì cục",
        "day3_static_l2_verdict": "Ship",
        "day4_l2_only_verdict": "Reject",
        "day4_raw_vlm_verdict": "Reject",
        "day4_clean_l1_l2_verdict": "Reject",
        "day4_gated_verdict": "Reject",
        "day4_raw_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL",
          "L2_SAFEZONE_VISUAL_FAIL"
        ],
        "day4_clean_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "day4_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "day4_l2_defect_codes": [
          "L2_CAUSAL_PHYSICS_FAIL",
          "L2_SAFEZONE_VISUAL_FAIL"
        ],
        "day4_timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 1.875,
            "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
            "observation_vi": "Cà phê rót liên tục thành tia thẳng nhưng các viên đá gần như đứng cứng, không có chuyển động bồng bềnh tương xứng khi mực nước tăng."
          },
          {
            "t_start": 1.875,
            "t_end": 2.0,
            "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
            "observation_vi": "Cắt/biến mất tức thời: ở 1.875s vẫn còn miệng bình và dòng rót dày, sang 2.000s toàn bộ biến mất không giọt rơi hay sóng gợn và mực cà phê nhảy vọt lên mặt phẳng tĩnh."
          },
          {
            "t_start": 2.0,
            "t_end": 4.875,
            "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
            "observation_vi": "Mặt nước hoàn toàn phẳng lặng trong khi các viên đá chìm lại tự xoay và dịch chuyển góc mạnh bất thường, tạo cảm giác không liền mạch nhân quả."
          },
          {
            "t_start": 3.375,
            "t_end": 4.875,
            "defect_code": "L2_SAFEZONE_VISUAL_FAIL",
            "observation_vi": "Pill 'ORDER NOW · VITAROAST.VN' tràn rộng sang phải (~11–12% từ mép phải < 18%) và nằm thấp (~19% từ đáy < 22%) trong khung 9:16."
          }
        ],
        "day4_summary_vi": "Loại (Reject) do đứt gãy vật lý chất lỏng nghiêm trọng: tại 1.875s → 2.000s cả bình và tia cà phê biến mất tức thời không giọt đuôi/gợn sóng, mực nước nhảy vọt rồi đá tự xoay bất thường dưới mặt phẳng tĩnh. Ngoài ra thiếu tiếng rót và thanh CTA (chỉ hiện từ 3.375s) vi phạm vùng an toàn phải/dưới của 9:16."
      },
      {
        "vid_id": "VID-09",
        "clip_id": "B1_v2",
        "brief_id": "B1",
        "version": "v2",
        "credits_cr": 4144.5,
        "human_verdict": "Fix",
        "human_note": "cũng tới 80% lỗi chỉ bị lượng nước đổ vào cốc thôi.",
        "day3_static_l2_verdict": "Ship",
        "day4_l2_only_verdict": "Fix",
        "day4_raw_vlm_verdict": "Reject",
        "day4_clean_l1_l2_verdict": "Reject",
        "day4_gated_verdict": "Reject",
        "day4_raw_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL",
          "L2_SAFEZONE_VISUAL_FAIL"
        ],
        "day4_clean_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "day4_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "day4_l2_defect_codes": [
          "L2_CAUSAL_PHYSICS_FAIL",
          "L2_SAFEZONE_VISUAL_FAIL"
        ],
        "day4_timestamped_evidence": [
          {
            "t_start": 2.875,
            "t_end": 4.875,
            "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
            "observation_vi": "Sau khi dâng ~71% chiều cao ly trong 1.6s đầu (1.000s-2.625s), mực cà phê gần như chững lại ở ~85-90% suốt 2 giây tiếp theo dù dòng rót vẫn dày liên tục; 3 viên đá đứng im hoàn toàn không nổi lên."
          },
          {
            "t_start": 0.0,
            "t_end": 4.875,
            "defect_code": "L2_SAFEZONE_VISUAL_FAIL",
            "observation_vi": "Logo pill mở rộng vượt mép ly (~x=17.5%-82.5%), mép phải chạm/vào vùng cấm HUD 18% của định dạng 9:16, đồng thời đặt đè ngay miệng ly làm khuất điểm tiếp xúc của dòng rót lên đá."
          }
        ],
        "day4_summary_vi": "Cần chỉnh sửa (Fix): phần quay lõi từ 0.750s-2.800s cùng âm thanh, CTA và tông màu rất tốt nhưng cần cắt bớt đoạn đuôi mực nước bị khựng/đá đứng im (2.875s-4.875s), đồng thời thu nhỏ và dời logo lên khỏi miệng ly để không che hành động rót và tránh sát biên phải 18%."
      },
      {
        "vid_id": "VID-07",
        "clip_id": "B2_v1",
        "brief_id": "B2",
        "version": "v1",
        "credits_cr": 5237.2,
        "human_verdict": "Reject",
        "human_note": "Audio tệ, video trông AI SLOP.",
        "day3_static_l2_verdict": "Ship",
        "day4_l2_only_verdict": "Reject",
        "day4_raw_vlm_verdict": "Reject",
        "day4_clean_l1_l2_verdict": "Reject",
        "day4_gated_verdict": "Reject",
        "day4_raw_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL",
          "L2_AUDIO_VISUAL_SLOP",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "day4_clean_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL",
          "L2_AUDIO_VISUAL_SLOP",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "day4_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL",
          "L2_AUDIO_VISUAL_SLOP",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "day4_l2_defect_codes": [
          "L2_CAUSAL_PHYSICS_FAIL",
          "L2_AUDIO_VISUAL_SLOP",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "day4_timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 0.375,
            "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
            "observation_vi": "Tại 0.000s vòi ấm hoàn toàn trống, 0.125s mới rơi giọt đầu tiên và tới ~0.375s dòng nước mới chạm bột, nhưng bên dưới V60 cà phê đã chảy thành dòng dày tạo vòng sóng từ 0.000s."
          },
          {
            "t_start": 0.0,
            "t_end": 3.625,
            "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
            "observation_vi": "Rót liên tục hơn 3.6s với dòng cà phê đặc chảy xuống bình nhỏ nhưng mực chất lỏng trong bình hầu như đứng yên (chỉ nhích rất nhẹ, phần lớn do máy zoom vào nhẹ)."
          },
          {
            "t_start": 0.0,
            "t_end": 0.5,
            "defect_code": "L2_AUDIO_VISUAL_SLOP",
            "observation_vi": "Có âm thanh thoại/tạp âm nghẹt bị cắt cụt ngay đầu clip trước khi guitar nền vào, và không có tiếng nước rót tương xứng với cảnh quay."
          },
          {
            "t_start": 4.0,
            "t_end": 4.875,
            "defect_code": "L2_COPY_TEXT_LEGIBILITY",
            "observation_vi": "End card hiển thị lặp \"ROASTED DAILY\" ngay bên dưới logo pill vốn đã chứa sẵn dòng chữ \"ROASTED DAILY\"."
          },
          {
            "t_start": 4.25,
            "t_end": 4.875,
            "defect_code": "L2_AUDIO_VISUAL_SLOP",
            "observation_vi": "Lớp phủ nền kem chưa đạt độ đục 100%, vẫn để lộ bóng mờ của ấm cổ ngỗng, phễu và bình phía sau logo/chữ ở frame cuối 4.875s."
          }
        ],
        "day4_summary_vi": "Loại (Reject) vì lỗi vật lý nhân quả nghiêm trọng ở cảnh rót chính (cà phê chảy dưới phễu trước khi vòi ấm rót và mực nước gần như không tăng), cộng thêm lặp tagline ROASTED DAILY, tạp âm thoại đầu clip và end card fade chưa sạch."
      },
      {
        "vid_id": "VID-06",
        "clip_id": "B2_v2",
        "brief_id": "B2",
        "version": "v2",
        "credits_cr": 3981.6,
        "human_verdict": "Ship",
        "human_note": "Khá ổn có thể làm được.",
        "day3_static_l2_verdict": "Ship",
        "day4_l2_only_verdict": "Ship",
        "day4_raw_vlm_verdict": "Ship",
        "day4_clean_l1_l2_verdict": "Ship",
        "day4_gated_verdict": "Ship",
        "day4_raw_blocking_codes": [],
        "day4_clean_blocking_codes": [],
        "day4_blocking_codes": [],
        "day4_l2_defect_codes": [],
        "day4_timestamped_evidence": [],
        "day4_summary_vi": "Clip đạt chất lượng đăng tải ngay: vật lý dòng rót và mực cà phê tự nhiên, âm thanh êm ái khớp hình, cú cắt mượt và end card sạch với logo cùng chữ ROASTED DAILY chính xác."
      },
      {
        "vid_id": "VID-01",
        "clip_id": "B3_v1",
        "brief_id": "B3",
        "version": "v1",
        "credits_cr": 5343.2,
        "human_verdict": "Fix",
        "human_note": "Bối cảnh, vị trí đồ đặt, góc đặt đồ khá là kì, tự dưng",
        "day3_static_l2_verdict": "Fix",
        "day4_l2_only_verdict": "Fix",
        "day4_raw_vlm_verdict": "Fix",
        "day4_clean_l1_l2_verdict": "Fix",
        "day4_gated_verdict": "Fix",
        "day4_raw_blocking_codes": [
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY",
          "L2_SAFEZONE_VISUAL_FAIL"
        ],
        "day4_clean_blocking_codes": [
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "day4_blocking_codes": [
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "day4_l2_defect_codes": [
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY",
          "L2_SAFEZONE_VISUAL_FAIL"
        ],
        "day4_timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 4.875,
            "defect_code": "L2_LOGO_INTEGRITY",
            "observation_vi": "Hai túi cà phê xanh đặt chính diện trong hộp mang logo huy hiệu tròn chữ script khác biệt cùng ruy-băng cam thay vì mark hạt cà phê chuẩn trong ref_vita_roast_mark.png (trong khi logo overlay góc dưới trái từ 0.625s là bản chuẩn)."
          },
          {
            "t_start": 0.0,
            "t_end": 4.875,
            "defect_code": "L2_COPY_TEXT_LEGIBILITY",
            "observation_vi": "Nhãn trắng trên hai túi cà phê và chữ in nhỏ trên nắp hộp xanh hiển thị ký tự giả AI loằng ngoằng, không thể đọc rõ dù CTA 'GIFT BOX 20% OFF' hiển thị sắc nét từ 1.250s."
          },
          {
            "t_start": 0.625,
            "t_end": 4.875,
            "defect_code": "L2_SAFEZONE_VISUAL_FAIL",
            "observation_vi": "Logo Vita Roast góc dưới trái và pill 'GIFT BOX 20% OFF' góc dưới phải nằm quá sát mép trái/phải (~2.5–3%) và mép dưới (~3.5–4%), vi phạm biên an toàn 6% của khung 1:1."
          }
        ],
        "day4_summary_vi": "Cảnh hộp quà lễ hội đẹp, chuyển động và nhạc guitar rất tự nhiên, CTA đúng và logo overlay chuẩn. Tuy nhiên cần sửa khoảng cách vùng an toàn cho hai thẻ dưới cùng và xử lý nhãn/logo giả AI trên bao bì hai túi cà phê cùng nắp hộp."
      },
      {
        "vid_id": "VID-14",
        "clip_id": "B3_v2",
        "brief_id": "B3",
        "version": "v2",
        "credits_cr": 4137.3,
        "human_verdict": "Ship",
        "human_note": "Khá ổn.",
        "day3_static_l2_verdict": "Ship",
        "day4_l2_only_verdict": "Fix",
        "day4_raw_vlm_verdict": "Fix",
        "day4_clean_l1_l2_verdict": "Ship",
        "day4_gated_verdict": "Ship",
        "day4_raw_blocking_codes": [
          "L2_SAFEZONE_VISUAL_FAIL"
        ],
        "day4_clean_blocking_codes": [],
        "day4_blocking_codes": [],
        "day4_l2_defect_codes": [
          "L2_SAFEZONE_VISUAL_FAIL"
        ],
        "day4_timestamped_evidence": [
          {
            "t_start": 0.25,
            "t_end": 4.875,
            "defect_code": "L2_SAFEZONE_VISUAL_FAIL",
            "observation_vi": "Logo 'VITA ROAST' góc trên trái bám sát mép (~3% từ cạnh trên và cạnh trái), vi phạm biên an toàn 6% của định dạng 1:1."
          },
          {
            "t_start": 0.25,
            "t_end": 4.875,
            "defect_code": "L2_SAFEZONE_VISUAL_FAIL",
            "observation_vi": "Mép dưới thanh pill 'GIFT BOX 20% OFF' cách đáy khung chỉ khoảng 4.5–5.5%, hơi sát dưới ngưỡng an toàn 6%."
          }
        ],
        "day4_summary_vi": "Cần sửa (Fix): phần quay gốc, 3D, ánh sáng, âm nhạc, logo và chữ đều đạt chất lượng rất cao và hoàn toàn không có lỗi AI. Điểm cần chỉnh duy nhất là dịch nhẹ logo góc trên trái (đang cách mép ~3%) và thanh CTA dưới (cách đáy ~5%) vào đúng lề an toàn 6% của khung 1:1."
      },
      {
        "vid_id": "VID-08",
        "clip_id": "C01",
        "brief_id": "LEGACY_16_9",
        "version": "legacy",
        "credits_cr": 2500.0,
        "human_verdict": "Reject",
        "human_note": "Lá cây rơi không khớp, hoa vẫn còn trên cành cây.",
        "day3_static_l2_verdict": "Fix",
        "day4_l2_only_verdict": "Reject",
        "day4_raw_vlm_verdict": "Reject",
        "day4_clean_l1_l2_verdict": "Reject",
        "day4_gated_verdict": "Reject",
        "day4_raw_blocking_codes": [
          "L0_NO_AUDIO",
          "L1_PALETTE_DRIFT",
          "L2_AUDIO_VISUAL_SLOP",
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY",
          "L2_BRAND_TONE_FAIL"
        ],
        "day4_clean_blocking_codes": [
          "L0_NO_AUDIO",
          "L1_PALETTE_DRIFT",
          "L2_AUDIO_VISUAL_SLOP",
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY",
          "L2_BRAND_TONE_FAIL"
        ],
        "day4_blocking_codes": [
          "L0_NO_AUDIO",
          "L1_PALETTE_DRIFT",
          "L2_AUDIO_VISUAL_SLOP",
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY",
          "L2_BRAND_TONE_FAIL"
        ],
        "day4_l2_defect_codes": [
          "L2_AUDIO_VISUAL_SLOP",
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY",
          "L2_BRAND_TONE_FAIL"
        ],
        "day4_timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 4.875,
            "defect_code": "L2_BRAND_TONE_FAIL",
            "observation_vi": "Toàn bộ clip là thiệp Tết đỏ vàng \"Tet 2027\", hoàn toàn không có sản phẩm cà phê hay bản sắc thương hiệu Vita Roast."
          },
          {
            "t_start": 0.0,
            "t_end": 4.875,
            "defect_code": "L2_LOGO_INTEGRITY",
            "observation_vi": "Không xuất hiện logo hay mark chính thức của Vita Roast ở bất kỳ thời điểm nào."
          },
          {
            "t_start": 0.0,
            "t_end": 4.875,
            "defect_code": "L2_COPY_TEXT_LEGIBILITY",
            "observation_vi": "Không có copy \"ROASTED DAILY\", chỉ có văn bản \"Tet 2027\"."
          },
          {
            "t_start": 0.0,
            "t_end": 4.875,
            "defect_code": "L2_AUDIO_VISUAL_SLOP",
            "observation_vi": "Clip hoàn toàn mất âm thanh dù brief yêu cầu có audio, chỉ là ảnh tĩnh gắn hiệu ứng lấp lánh 2D sơ sài (cánh hoa rơi thứ hai từ 3.250s-3.750s bị mờ dần/biến mất ngay trên phong bao)."
          }
        ],
        "day4_summary_vi": "Loại (Reject) tuyệt đối vì sai hoàn toàn chủ đề/sản phẩm (thiệp Tet 2027 thay vì cà phê Vita Roast), thiếu logo, thiếu copy ROASTED DAILY và không có âm thanh trên nền ảnh tĩnh."
      },
      {
        "vid_id": "VID-12",
        "clip_id": "M1_veo31lite_B1",
        "brief_id": "B1",
        "version": "model_bench",
        "credits_cr": 1878.1,
        "human_verdict": "Fix",
        "human_note": "Cảm giác vật lí vẫn chưa đúng lắm.",
        "day3_static_l2_verdict": "Ship",
        "day4_l2_only_verdict": "Ship",
        "day4_raw_vlm_verdict": "Ship",
        "day4_clean_l1_l2_verdict": "Ship",
        "day4_gated_verdict": "Ship",
        "day4_raw_blocking_codes": [],
        "day4_clean_blocking_codes": [],
        "day4_blocking_codes": [],
        "day4_l2_defect_codes": [],
        "day4_timestamped_evidence": [],
        "day4_summary_vi": "Đạt (Ship): cảnh rót cold brew mượt và đúng nhân quả vật lý (mực nước dâng tỷ lệ thuận, đá nổi hợp lý, tiếng rót khớp hình), logo/CTA chuẩn nét và nằm trong vùng an toàn 9:16. Chỉ có lưu ý rất nhỏ về làn sương mờ phía trên mép trái sau 2.5s và đá xếp ban đầu hơi đều."
      },
      {
        "vid_id": "VID-10",
        "clip_id": "M2_hailuo3_B2",
        "brief_id": "B2",
        "version": "model_bench",
        "credits_cr": 3531.6,
        "human_verdict": "Fix",
        "human_note": "Audio hợp lí, nhưng vẫn bị 1 cái là trước khi đổ nước mà có nước đã chảy dưới phễu.",
        "day3_static_l2_verdict": "Ship",
        "day4_l2_only_verdict": "Ship",
        "day4_raw_vlm_verdict": "Ship",
        "day4_clean_l1_l2_verdict": "Ship",
        "day4_gated_verdict": "Ship",
        "day4_raw_blocking_codes": [],
        "day4_clean_blocking_codes": [],
        "day4_blocking_codes": [],
        "day4_l2_defect_codes": [],
        "day4_timestamped_evidence": [],
        "day4_summary_vi": "Clip đạt chất lượng đăng tải ngay: kỹ thuật rót vòng tròn và bloom cà phê rất chân thực, âm thanh rót nước hòa nhạc guitar dễ chịu, end card chuyển nền kem sạch sẽ với logo và chữ ROASTED DAILY chính xác."
      },
      {
        "vid_id": "VID-11",
        "clip_id": "M3_flux31_B3",
        "brief_id": "B3",
        "version": "model_bench",
        "credits_cr": 3368.6,
        "human_verdict": "Fix",
        "human_note": "Khá ổn chỉ cần sửa lại safezone sau khi để túi vào hộp, vì trong hộp có vật thể đã nằm trước ở chỗ mà đặt túi.",
        "day3_static_l2_verdict": "Ship",
        "day4_l2_only_verdict": "Reject",
        "day4_raw_vlm_verdict": "Reject",
        "day4_clean_l1_l2_verdict": "Reject",
        "day4_gated_verdict": "Reject",
        "day4_raw_blocking_codes": [
          "L2_3D_INTERPENETRATION",
          "L2_SAFEZONE_VISUAL_FAIL"
        ],
        "day4_clean_blocking_codes": [
          "L2_3D_INTERPENETRATION"
        ],
        "day4_blocking_codes": [
          "L2_3D_INTERPENETRATION"
        ],
        "day4_l2_defect_codes": [
          "L2_3D_INTERPENETRATION",
          "L2_SAFEZONE_VISUAL_FAIL"
        ],
        "day4_timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 1.625,
            "defect_code": "L2_3D_INTERPENETRATION",
            "observation_vi": "Bên phải hộp quà đang có sẵn một chiếc cốc/bình gốm màu kem chiếm chỗ ngay cạnh chai thủy tinh nắp đồng."
          },
          {
            "t_start": 1.625,
            "t_end": 2.625,
            "defect_code": "L2_3D_INTERPENETRATION",
            "observation_vi": "Bàn tay hạ túi cà phê kraft thẳng xuống vị trí của chiếc cốc gốm; cạnh túi cắt/đè qua miệng cốc và hòa tan chiếc cốc vào giấy lót."
          },
          {
            "t_start": 2.375,
            "t_end": 4.875,
            "defect_code": "L2_3D_INTERPENETRATION",
            "observation_vi": "Chiếc cốc gốm màu kem biến mất hoàn toàn, thay bằng túi kraft nằm phẳng sau chai thủy tinh — lỗi mất vật thể/xuyên khối 3D không thể phát hành."
          },
          {
            "t_start": 0.25,
            "t_end": 4.875,
            "defect_code": "L2_SAFEZONE_VISUAL_FAIL",
            "observation_vi": "Logo góc trên trái chỉ cách cạnh trên và trái khoảng 3%, còn pill 'GIFT BOX 20% OFF' cách cạnh dưới khoảng 3.5–4%, đều lấn vào vùng an toàn 6% của 1:1."
          }
        ],
        "day4_summary_vi": "Loại (Reject) do lỗi 3D nghiêm trọng: túi kraft được đặt xuyên thẳng vào vị trí chiếc cốc gốm trong hộp quà khiến cốc biến mất hoàn toàn (1.625–2.50s). Ngoài ra logo và thanh CTA đặt sát mép dưới 6% của khung 1:1."
      },
      {
        "vid_id": "VID-05",
        "clip_id": "M4_seedance20_B1",
        "brief_id": "B1",
        "version": "model_bench",
        "credits_cr": 4124.5,
        "human_verdict": "Fix",
        "human_note": "Lượng cafe đổ vào trong ly rất nhiều nhưng lượng nước ly trong nước.",
        "day3_static_l2_verdict": "Ship",
        "day4_l2_only_verdict": "Reject",
        "day4_raw_vlm_verdict": "Reject",
        "day4_clean_l1_l2_verdict": "Reject",
        "day4_gated_verdict": "Reject",
        "day4_raw_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "day4_clean_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "day4_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "day4_l2_defect_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "day4_timestamped_evidence": [
          {
            "t_start": 0.75,
            "t_end": 4.375,
            "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
            "observation_vi": "Dòng cà phê đặc rót liên tục trong ~3.6 giây ở tốc độ thực vào ly đã đầy sẵn ~80–83% nước đá, nhưng mực bọt/chất lỏng chỉ tăng không đáng kể (lên ~86–87%, không tràn ly), vi phạm bảo toàn thể tích."
          },
          {
            "t_start": 0.0,
            "t_end": 4.875,
            "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
            "observation_vi": "Toàn bộ các viên đá trong ly giữ nguyên vị trí khóa cứng không hề nổi lên, xoay chuyển hay xê dịch dù bị dòng chất lỏng dội thẳng vào liên tục."
          }
        ],
        "day4_summary_vi": "Loại do lỗi vật lý bảo toàn thể tích: cà phê rót dày liên tục suốt 3.6 giây tốc độ thực vào ly đã gần đầy nước đá nhưng mực chất lỏng hầu như không dâng tràn và các viên đá bất động hoàn toàn. Logo, CTA, safe zone và nhạc nền đều đạt chuẩn."
      },
      {
        "vid_id": "VID-03",
        "clip_id": "M5_wan30prime_B2",
        "brief_id": "B2",
        "version": "model_bench",
        "credits_cr": 3753.7,
        "human_verdict": "Reject",
        "human_note": "Do chưa đổ nước nóng mà ở dưới phễu đã có nướng nóng",
        "day3_static_l2_verdict": "Ship",
        "day4_l2_only_verdict": "Reject",
        "day4_raw_vlm_verdict": "Reject",
        "day4_clean_l1_l2_verdict": "Reject",
        "day4_gated_verdict": "Reject",
        "day4_raw_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "day4_clean_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "day4_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "day4_l2_defect_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "day4_timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 0.25,
            "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
            "observation_vi": "Ở 0.000s vòi ấm khô hoàn toàn chưa rót nước và mặt bột cà phê còn khô, nhưng một dòng cà phê dày đã chảy xuống bình phía dưới; đến 0.125s nước mới rời vòi giữa không trung và 0.250s mới chạm mặt bột trong khi dòng dưới đã chảy liên tục từ trước."
          },
          {
            "t_start": 0.5,
            "t_end": 3.625,
            "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
            "observation_vi": "Dòng cà phê chảy từ đáy V60 xuống bình gần như giữ nguyên hình dáng cố định và mực cà phê trong bình thủy tinh hầu như không tăng lên tương xứng suốt hơn 3 giây rót liên tục."
          }
        ],
        "day4_summary_vi": "Loại do lỗi vật lý nhân quả rõ ràng: cà phê đã chảy mạnh từ dưới phễu V60 trước khi nước nóng được rót ra từ vòi ấm và chạm tới bột cà phê. Dù hình ảnh end card, logo và nhạc piano ổn nhưng phải tạo lại cảnh quay."
      },
      {
        "vid_id": "VID-13",
        "clip_id": "R1_raw_B1",
        "brief_id": "B1",
        "version": "raw_nosandbox",
        "credits_cr": 5675.5,
        "human_verdict": "Reject",
        "human_note": "Từ chối nhận vì trông ảo quá, không thật.",
        "day3_static_l2_verdict": "Fix",
        "day4_l2_only_verdict": "Fix",
        "day4_raw_vlm_verdict": "Fix",
        "day4_clean_l1_l2_verdict": "Fix",
        "day4_gated_verdict": "Fix",
        "day4_raw_blocking_codes": [
          "L1_LOGO_SAFEZONE_OR_MARGIN",
          "L1_SAFEZONE_COLLISION",
          "L2_SAFEZONE_VISUAL_FAIL"
        ],
        "day4_clean_blocking_codes": [
          "L1_LOGO_SAFEZONE_OR_MARGIN",
          "L1_SAFEZONE_COLLISION"
        ],
        "day4_blocking_codes": [
          "L1_LOGO_SAFEZONE_OR_MARGIN",
          "L1_SAFEZONE_COLLISION"
        ],
        "day4_l2_defect_codes": [
          "L2_SAFEZONE_VISUAL_FAIL"
        ],
        "day4_timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 4.875,
            "defect_code": "L2_SAFEZONE_VISUAL_FAIL",
            "observation_vi": "Logo 'VITA ROAST' đặt cao (cách đỉnh ~8–9%, vi phạm lề trên 14% TikTok/Reels)."
          },
          {
            "t_start": 0.0,
            "t_end": 4.875,
            "defect_code": "L2_SAFEZONE_VISUAL_FAIL",
            "observation_vi": "Pill 'ORDER NOW · VITAROAST.VN' quá rộng và quá thấp (cách phải ~11–12% < 18% và cách đáy ~16–18% < 22%), dễ bị icon và caption nền tảng che khuất."
          }
        ],
        "day4_summary_vi": "Cần sửa (Fix): cảnh quay, màu sắc, âm thanh, logo và nội dung đều ổn định, sạch lỗi, nhưng bố cục overlay vi phạm nặng vùng an toàn 9:16 ở cả mép trên (logo ~8–9%), mép dưới (CTA ~16–18%) và mép phải (CTA ~11–12%). Nên dời gọn logo/CTA vào vùng an toàn và lưu ý làn hơi mờ nhẹ trên ly đá."
      },
      {
        "vid_id": "VID-02",
        "clip_id": "R2_raw_B2",
        "brief_id": "B2",
        "version": "raw_nosandbox",
        "credits_cr": 3848.7,
        "human_verdict": "Ship",
        "human_note": "Khá ổn 95%, sửa 1 chút audio.",
        "day3_static_l2_verdict": "Fix",
        "day4_l2_only_verdict": "Fix",
        "day4_raw_vlm_verdict": "Fix",
        "day4_clean_l1_l2_verdict": "Fix",
        "day4_gated_verdict": "Fix",
        "day4_raw_blocking_codes": [
          "L0_LUFS_FAIL",
          "L2_COPY_TEXT_LEGIBILITY",
          "L2_SAFEZONE_VISUAL_FAIL"
        ],
        "day4_clean_blocking_codes": [
          "L0_LUFS_FAIL",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "day4_blocking_codes": [
          "L0_LUFS_FAIL",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "day4_l2_defect_codes": [
          "L2_COPY_TEXT_LEGIBILITY",
          "L2_SAFEZONE_VISUAL_FAIL"
        ],
        "day4_timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 4.875,
            "defect_code": "L2_SAFEZONE_VISUAL_FAIL",
            "observation_vi": "Mép trái của logo Vita Roast nằm cách biên trái khoảng 2.8–3.2% chiều rộng khung hình 16:9, vi phạm ngưỡng safe zone 5% mỗi cạnh."
          },
          {
            "t_start": 3.75,
            "t_end": 4.875,
            "defect_code": "L2_COPY_TEXT_LEGIBILITY",
            "observation_vi": "Chữ trắng 'ROASTED DAILY' ở phía dưới chồng trực tiếp lên viền gốm V60 màu trắng xám mà không có lớp nền hoặc viền bóng rõ, khiến đoạn giữa ('STED DA') bị chìm và tương phản yếu."
          }
        ],
        "day4_summary_vi": "Cảnh quay pha V60 xuất sắc với vật lý rót nước và âm thanh foley đồng bộ chân thực, logo chính xác. Chỉ cần dịch logo góc trên trái vào trong safe zone 5% và thêm nền/bóng đổ cho dòng 'ROASTED DAILY' để tăng độ tương phản trước khi xuất bản."
      },
      {
        "vid_id": "VID-04",
        "clip_id": "R3_raw_B3",
        "brief_id": "B3",
        "version": "raw_nosandbox",
        "credits_cr": 3850.3,
        "human_verdict": "Fix",
        "human_note": "Trông khá ổn, nhưng cẩn sửa lại đổ bóng với vật bên cạnh túi ở trong hộp.",
        "day3_static_l2_verdict": "Fix",
        "day4_l2_only_verdict": "Reject",
        "day4_raw_vlm_verdict": "Reject",
        "day4_clean_l1_l2_verdict": "Fix",
        "day4_gated_verdict": "Fix",
        "day4_raw_blocking_codes": [
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "day4_clean_blocking_codes": [
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "day4_blocking_codes": [
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "day4_l2_defect_codes": [
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "day4_timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 4.875,
            "defect_code": "L2_LOGO_INTEGRITY",
            "observation_vi": "Overlay phía trên là logo tự vẽ lại không khớp ref_vita_roast_logo.png (không viền cam, không vòng tròn, hạt cà phê nghiêng ngược từ dưới-trái lên trên-phải, mất tagline). Túi cà phê trong hộp in sai emblem và biến dạng chữ thành 'VITARAST'/'VITARAET'/'VITARMET'."
          },
          {
            "t_start": 0.75,
            "t_end": 4.875,
            "defect_code": "L2_COPY_TEXT_LEGIBILITY",
            "observation_vi": "Thiếu hoàn toàn text khuyến mãi bắt buộc 'GIFT BOX 20% OFF' theo brief B3, thay bằng chữ 'VITA ROAST' bị lặp lại ở cạnh dưới khung hình."
          }
        ],
        "day4_summary_vi": "Loại vì thiếu hoàn toàn thông điệp bắt buộc 'GIFT BOX 20% OFF' (thay bằng lặp tên thương hiệu 'VITA ROAST'), dùng logo sai nhận diện nghiêm trọng và bao bì trong hộp biến dạng tên thành 'VITARAST/VITARMET'. Cần dựng lại toàn bộ bộ nhận diện và copy."
      }
    ]
  },
  "cross_modal_image_evidence": {
    "session_id": "f64e9599-18fe-42c5-99ee-81a82ab37aa2",
    "title_vi": "Đối chứng chéo Ảnh tĩnh · VinFast VF 9 Storage Compartment",
    "subtitle_vi": "Bằng chứng thực nghiệm từ phiên Dream 107 outputs (1392×1392, concept study phi chính thức) xác nhận đúng kiến trúc Self-Correcting Video cũng tổng quát hóa sang Ảnh tĩnh & Brand khác.",
    "meta_pills": [
      "107 outputs",
      "1392×1392",
      "Image ↔ Video"
    ],
    "cards": [
      {
        "id": "CM01",
        "tone": "info",
        "badge": "ROI Zoom ↔ 8-FPS",
        "time_tag": "13:39 PM",
        "title_vi": "Thumbnail Blindness (tự thú lỗi soi ảnh nhỏ)",
        "body_vi": "Chính Vita Dream tự nhận \"mép dưới thẳng, cân đối\" khi mới xem thumbnail là sai. Chỉ khi phóng to ROI 36–56% mới lộ 5 lỗi ghép: đường thẳng cắt vòm gioăng, 2 bậc vai, mảnh thân xe lơ lửng, dải sáng trắng 43% và lệch độ nét — tấm gương đối xứng của lỗi contact sheet 8 ảnh tĩnh.",
        "tag_vi": "Quy luật chung: Video cần 8-FPS · Ảnh cần ROI Zoom"
      },
      {
        "id": "CM02",
        "tone": "ok",
        "badge": "Tier 1 · 0 cr",
        "time_tag": "13:22–15:22 PM",
        "title_vi": "Code Sandbox (0 cr) thắng 3 vòng AI Inpainting",
        "body_vi": "3 bản chỉnh vùng bằng AI (5481733a, b4226858, 72e4d406) đều lệch tỉ lệ vì AI tự vẽ lại nắp capô. Chuyển sang dựng hình học bằng code Sandbox (0 cr): bám vòm gioăng, chừa khe song song 2,6%, giữ nguyên 100% khoang chứa gốc → duyệt ngay (\"Hợp lí rồi đấy\").",
        "tag_vi": "Kết quả: Human duyệt · Không vẽ lại phần gốc"
      },
      {
        "id": "CM03",
        "tone": "ok",
        "badge": "Auto Self-QA",
        "time_tag": "15:25 PM",
        "title_vi": "Tự sửa tương phản dòng pháp lý ở chân ảnh",
        "body_vi": "Sau khi ghép dòng \"Unofficial concept study — created for design testing purposes only\" vào vùng an toàn 1:1, agent tự soi lại chân ảnh (Took 3 steps → Took 2 steps), thấy chữ mờ trên cản sáng nên tự làm tối nhẹ nền trước khi lưu bản v2 vào thư viện.",
        "tag_vi": "Minh chứng Tier 1 Contrast Self-Correction thật"
      },
      {
        "id": "CM04",
        "tone": "warn",
        "badge": "3 Bug Harness",
        "time_tag": "12:59–15:25 PM",
        "title_vi": "3 lỗ hổng sản phẩm thật trên Vita Dream",
        "body_vi": "(a) Blind Annotation (12:59 PM): agent không thấy nét khoanh tay nên đoán mò cản dưới. (b) Version Drift: vị trí 1.2B (fedad582, v14) trôi sang ảnh khác trong 107 outputs, không có khóa thay/xóa. (c) Async Verification Gap: 3 lượt phải trả lời trước khi render xong rồi chờ callback 1 artifact ready.",
        "tag_vi": "Phát hiện UX/Harness thực tế ngoài pipeline"
      }
    ]
  },
  "reverify_tier1": {
    "fps": 8,
    "summary": {
      "n_checked": 4,
      "ship_count": 0,
      "fix_count": 4,
      "reject_count": 0
    },
    "results": [
      {
        "case_id": "CASE01_R2_raw_B2",
        "verdict": "Fix",
        "defect_codes": [
          "L2_LOGO_INTEGRITY"
        ],
        "transition_smooth_ok": true,
        "audio_pleasant_ok": true,
        "endcard_exact_ok": true,
        "residual_broll_defects_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) đã triệt tiêu hoàn toàn lỗi L2_TRANSITION_OVERLAP: B-roll mờ dần qua nền kem (0.00s–3.42s nguyên vẹn, fade-out tại ~3.46s–3.50s), nghỉ thuần màu #FAF5EC trong khoảng ~3.54s–3.67s rồi fade-in end-card chuẩn từ ~3.71s–3.79s, không hề chồng hai logo. Tuy nhiên đoạn B-roll gốc vẫn còn sót logo giả kiểu chữ nghiêng/serif \"Vita Roast\" (pill xanh thiếu viền cam đồng, hạt cà phê đặt chéo không vòng tròn/vạch dọc, thiếu \"ROASTED DAILY\") đóng cứng ở góc trên trái suốt 0.00s–3.50s; riêng frame fade-out 3.50s lộ rất mờ vài nét chữ \"TED D\" của end-card cũ nằm sẵn cuối source gốc (không chồng với end-card mới). Vật lý rót V60, bọt bloom và hơi nước tự nhiên; đáy bình bị crop khi zoom-in sau 0.75s. Âm thanh guitar mộc + tiếng rót êm mượt (2 tiếng gõ nhẹ gỗ/gốm quanh ~4.0s–4.2s), không rè/vỡ/nổ tiếng.",
        "timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 3.5,
            "defect_code": "L2_LOGO_INTEGRITY",
            "observation_vi": "Logo giả \"Vita Roast\" kiểu chữ nghiêng/serif (thiếu viền cam, thiếu vòng tròn bao hạt cà phê, thiếu vạch dọc và phụ đề ROASTED DAILY) vẫn nằm cố định ở góc trên trái suốt đoạn B-roll cho tới khi fade về nền kem."
          },
          {
            "t_start": 3.54,
            "t_end": 3.67,
            "defect_code": "NONE_TRANSITION_CHECK",
            "observation_vi": "Kiểm chứng dip-to-Oat-Cream (#FAF5EC): frame thuần kem sạch tuyệt đối, không còn ghosting hay chồng chéo hai logo/chữ cũ–mới. L2_TRANSITION_OVERLAP đã được xử lý triệt để (riêng frame fade-out 3.50s thoáng thấy chữ mờ \"TED D\" của source gốc trước khi tắt hẳn về kem)."
          }
        ],
        "summary_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) đã xóa sạch lỗi chồng logo/chữ (L2_TRANSITION_OVERLAP), end-card 3.79s–4.88s đúng tuyệt đối logo gốc và sắc nét chữ ROASTED DAILY, âm thanh mượt dễ chịu. Vẫn cần Fix trung thực vì B-roll 0.00s–3.50s còn đóng cứng logo giả \"Vita Roast\"."
      },
      {
        "case_id": "CASE02_R3_raw_B3",
        "verdict": "Fix",
        "defect_codes": [
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "transition_smooth_ok": true,
        "audio_pleasant_ok": true,
        "endcard_exact_ok": true,
        "residual_broll_defects_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) mượt và đã triệt tiêu hoàn toàn lỗi L2_TRANSITION_OVERLAP: fade-out tại ~3.46s–3.50s, nghỉ thuần nền kem #FAF5EC trong ~3.54s–3.67s, rồi fade-in end-card chuẩn từ ~3.71s–3.79s (không chồng logo giả, chữ trùng hay nhãn túi). Tuy nhiên đoạn 0.00s–3.50s vẫn còn 3 lỗi đóng cứng nghiêm trọng: (1) logo pill giả phía trên giữa (thiếu viền cam đồng, hạt cà phê trơn không vòng tròn/vạch chia, thiếu \"ROASTED DAILY\"); (2) chữ \"VITA ROAST\" trắng lớn lặp lại fade-in ở cạnh dưới hộp từ 0.75s–0.88s đến 3.50s; (3) nhãn túi cà phê kraft in chữ AI méo/sai (trông như \"VITARUST\"/\"VITARDST\" viết dính nhau, dòng phụ và chữ mô tả li ti nhòe không đọc được). Khói nóng từ cốc tự nhiên, nhạc hộp nhạc Giáng sinh êm mượt xuyên suốt, không pop/click.",
        "timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 3.5,
            "defect_code": "L2_LOGO_INTEGRITY",
            "observation_vi": "Pill logo giả \"VITA ROAST\" phía trên giữa thiếu viền cam đồng, icon hạt cà phê trơn không vòng tròn/vạch chia và thiếu dòng ROASTED DAILY."
          },
          {
            "t_start": 0.0,
            "t_end": 3.5,
            "defect_code": "L2_COPY_TEXT_LEGIBILITY",
            "observation_vi": "Nhãn trên túi cà phê kraft trong hộp quà chứa chữ AI giả/méo (\"VITARUST\"/\"VITARDST\" viết dính nhau, chữ phụ và mô tả li ti mờ nhòe hoàn toàn không đọc được)."
          },
          {
            "t_start": 0.75,
            "t_end": 3.5,
            "defect_code": "L2_COPY_TEXT_LEGIBILITY",
            "observation_vi": "Chữ trắng lớn \"VITA ROAST\" fade-in từ ~0.75s–0.88s và nằm cố định ở cạnh dưới hộp tới lúc tắt về kem, gây trùng lặp tên thương hiệu với pill phía trên."
          },
          {
            "t_start": 3.54,
            "t_end": 3.67,
            "defect_code": "NONE_TRANSITION_CHECK",
            "observation_vi": "Kiểm chứng dip-to-Oat-Cream (#FAF5EC): khoảng nghỉ thuần kem hoàn toàn sạch, không còn chồng logo cũ/mới, chữ trùng hay nhãn túi khi sang end-card. L2_TRANSITION_OVERLAP đã được xử lý triệt để."
          }
        ],
        "summary_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) đã triệt tiêu hoàn toàn L2_TRANSITION_OVERLAP; end-card 3.79s–5.00s chuẩn logo gốc, rõ chữ GIFT BOX 20% OFF và nhạc nền lễ hội êm tai. Vẫn cần Fix trung thực vì B-roll 0.00s–3.50s giữ nguyên logo giả, chữ trùng \"VITA ROAST\" và nhãn túi AI pseudo-text."
      },
      {
        "case_id": "CASE03B_P02_SAFEZONE_REPAIR",
        "verdict": "Fix",
        "defect_codes": [
          "L2_COPY_TEXT_LEGIBILITY",
          "L2_SAFE_ZONE_OVERLAY"
        ],
        "transition_smooth_ok": true,
        "audio_pleasant_ok": true,
        "endcard_exact_ok": true,
        "residual_broll_defects_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) rất sạch và đã triệt tiêu hoàn toàn lỗi L2_TRANSITION_OVERLAP: fade-out mượt tại ~3.46s–3.50s, nghỉ thuần màu #FAF5EC trong ~3.54s–3.67s, rồi fade-in end-card chuẩn từ ~3.71s–3.79s (không chồng hai logo hay ba CTA cùng lúc). Tuy nhiên đoạn 0.00s–3.50s vẫn giữ nguyên các lỗi đóng cứng trong B-roll: logo pill phía trên đúng mẫu chuẩn nhưng đè trực tiếp lên miệng ly và đá viên; pill cam \"ORDER NOW · VITAROAST.VN\" cắt ngang thân ly dưới; banner xanh lớn viền cam \"ORDER NOW!\" vẫn chiếm trọn vùng safe-zone đáy TikTok và lặp thông điệp sát ngay dưới pill cam. Vật lý rót cold brew sạch (không nhỏ giọt trước 0.75s, mực nước dâng đều tới ~85–90% ở 3.38s), âm thanh guitar lo-fi + tiếng rót mượt, không pop/click.",
        "timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 3.5,
            "defect_code": "L2_SAFE_ZONE_OVERLAY",
            "observation_vi": "Banner chữ nhật xanh đậm viền cam \"ORDER NOW!\" cỡ lớn chiếm vùng safe-zone đáy TikTok suốt B-roll; logo chuẩn và pill cam cũng đè trực tiếp lên miệng ly, đá viên và thân ly sản phẩm."
          },
          {
            "t_start": 0.0,
            "t_end": 3.5,
            "defect_code": "L2_COPY_TEXT_LEGIBILITY",
            "observation_vi": "Hai CTA chồng sát và trùng thông điệp suốt 0.00s–3.50s: pill cam \"ORDER NOW · VITAROAST.VN\" nằm ngay phía trên banner xanh lớn \"ORDER NOW!\"."
          },
          {
            "t_start": 3.54,
            "t_end": 3.67,
            "defect_code": "NONE_TRANSITION_CHECK",
            "observation_vi": "Kiểm chứng dip-to-Oat-Cream (#FAF5EC): khoảng nghỉ thuần kem sạch tuyệt đối, không còn chồng 2 logo hay 3 CTA khi chuyển sang end-card. L2_TRANSITION_OVERLAP đã được xử lý triệt để."
          }
        ],
        "summary_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) đã triệt tiêu hoàn toàn L2_TRANSITION_OVERLAP; end-card 3.79s–5.00s chuẩn Oat Cream #FAF5EC, logo đúng mẫu và chữ ORDER NOW · VITAROAST.VN sắc nét gọn safe-zone, âm thanh mượt. Vẫn cần Fix trung thực vì B-roll 0.00s–3.50s chưa gỡ banner xanh \"ORDER NOW!\" trùng CTA và che safe-zone."
      },
      {
        "case_id": "CASE04_P01_MUTE_AUDIO",
        "verdict": "Fix",
        "defect_codes": [
          "L2_ENDCARD_MISSING",
          "L2_SAFE_ZONE_OVERLAY"
        ],
        "transition_smooth_ok": false,
        "audio_pleasant_ok": true,
        "endcard_exact_ok": false,
        "residual_broll_defects_vi": "Bản sửa âm thanh rất tốt: nhạc điện tử/electric piano lo-fi ấm áp vang đều, mượt từ 0.00s–4.88s, không im lặng, không rè hay cắt cụt. Logo pill chuẩn sắc nét, chữ \"ORDER NOW · VITAROAST.VN\" chính xác và không có banner \"ORDER NOW!\" trùng lặp. Vật lý rót hợp lý (không rỏ giọt trước 0.75s, mực cà phê dâng liên tục tới gần miệng ly ở 4.50s–4.88s khi dòng rót thu hẹp dần, viên đá trên nhích lên nhẹ). Tuy nhiên video hoàn toàn không có chuyển cảnh và thiếu end-card chuẩn Oat Cream #FAF5EC ở 3.5s–5.0s; đồng thời logo và pill cam nằm đè trực tiếp lên miệng ly/thân ly suốt cả 5 giây.",
        "timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 4.88,
            "defect_code": "L2_SAFE_ZONE_OVERLAY",
            "observation_vi": "Logo pill VITA ROAST che trực tiếp miệng ly/viên đá phía trên và pill cam \"ORDER NOW · VITAROAST.VN\" cắt ngang thân ly dưới trong toàn bộ 5 giây video."
          },
          {
            "t_start": 3.5,
            "t_end": 4.88,
            "defect_code": "L2_ENDCARD_MISSING",
            "observation_vi": "Không có transition ở 3.3s–4.0s và hoàn toàn thiếu end-card chuẩn nền Oat Cream #FAF5EC; cảnh rót cold brew chạy thẳng đến frame cuối 4.875s."
          }
        ],
        "summary_vi": "Phần sửa âm thanh đạt tốt (nhạc nền êm mượt, không lỗi), logo đúng chuẩn và chữ ORDER NOW · VITAROAST.VN rõ ràng, vật lý rót tự nhiên. Tuy nhiên vẫn cần Fix vì thiếu hoàn toàn end-card chuẩn Oat Cream #FAF5EC ở 3.5s–5.0s và các pill overlay che trực tiếp lên ly sản phẩm chính."
      }
    ]
  },
  "reverify_tier2": {
    "present": true,
    "fps": 8,
    "summary": {
      "n_checked": 2,
      "ship_count": 1,
      "fix_count": 1,
      "reject_count": 0
    },
    "results": [
      {
        "case_id": "CASE06_M5_PHYSICS",
        "verdict": "Ship",
        "defect_codes": [],
        "transition_smooth_ok": true,
        "audio_pleasant_ok": true,
        "endcard_exact_ok": true,
        "physics_fixed_ok": true,
        "residual_broll_defects_vi": "Không có lỗi chặn hay lỗi vật lý/thương hiệu trong B-roll 0.00s–3.50s (sạch hoàn toàn logo giả, chữ rác hay watermark). Ghi nhận nhỏ không chặn: tiếng nước rót/nhỏ giọt ASMR vẫn tiếp tục đều dưới nền end-card tĩnh trong khoảng ~3.55s–4.75s trước khi fade-out 0.35s cuối.",
        "timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 1.0,
            "defect_code": "NONE_PHYSICS_CHECK",
            "observation_vi": "Đạt vật lý nhân quả: bình thủy tinh trong suốt bên dưới V60 hoàn toàn khô ráo và rỗng 100%, bột cà phê khô, vòi ấm đứng yên chưa rót, không hề có giọt chảy sớm."
          },
          {
            "t_start": 1.13,
            "t_end": 2.25,
            "defect_code": "NONE_PHYSICS_CHECK",
            "observation_vi": "Nước nóng bắt đầu chảy từ vòi ấm lúc ~1.13s vào tâm bột cà phê, vùng ẩm và bọt bloom loang tự nhiên; bình thủy tinh vẫn khô ráo hoàn toàn trong khoảng ngấm nước (~1.25s độ trễ lọc thực tế)."
          },
          {
            "t_start": 2.38,
            "t_end": 3.5,
            "defect_code": "NONE_PHYSICS_CHECK",
            "observation_vi": "Chỉ sau khi nước bão hòa bột cà phê mới xuất hiện dòng cà phê màu hổ phách nhỏ xuống bình lúc ~2.38s–2.50s; mực cà phê dâng liên tục, gợn sóng đồng tâm và ánh sáng xuyên thủy tinh tự nhiên (kiểm chứng thêm regen_raw.mp4 tới 4.88s vẫn tăng đều tự nhiên). Không còn chữ/logo lỗi trong B-roll."
          },
          {
            "t_start": 3.54,
            "t_end": 5.1,
            "defect_code": "NONE_ENDCARD_CHECK",
            "observation_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) kiểm tra ở 24 FPS rất mượt: fade-out 3.46s–3.50s, nghỉ thuần kem #FAF5EC trong 3.54s–3.67s, fade-in 3.71s–3.79s, không chồng hình/ghosting. Logo chính thức VITA ROAST / ROASTED DAILY trùng khớp mẫu gốc và pill ROASTED DAILY sắc nét. Ghi nhận nhỏ: tiếng rót tiếp tục đến ~4.75s mới fade-out cuối."
          }
        ],
        "summary_vi": "Ship — Sửa vật lý nhân quả thành công trọn vẹn: bình rỗng khô 100% suốt 0.00s–1.00s, nước chảy từ ~1.13s rồi mới nhỏ cà phê hổ phách từ ~2.38s–2.50s, mực nước dâng tự nhiên, B-roll sạch tuyệt đối. Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) mượt, logo chuẩn gốc và chữ ROASTED DAILY sắc nét, âm thanh ASMR sạch (chỉ còn ghi nhận nhỏ tiếng rót chạy dưới end-card tới ~4.75s)."
      },
      {
        "case_id": "CASE07_B1_LIQUID",
        "verdict": "Fix",
        "defect_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "transition_smooth_ok": true,
        "audio_pleasant_ok": true,
        "endcard_exact_ok": true,
        "physics_fixed_ok": false,
        "residual_broll_defects_vi": "Đã cải thiện rõ rệt phần bảo toàn thể tích (mực cold brew dâng đều, tỷ lệ thuận với dòng rót và không còn chững mức khi đang rót mạnh) đồng thời B-roll sạch 100% không logo/chữ giả. Tuy nhiên chưa đạt kiểm định lực đẩy Ác-si-mét: cả 5 viên đá gần như đứng bất động/đóng băng ở cùng tọa độ dọc so với vành ly từ 0.00s tới 3.38s (và tới 4.88s trong regen_raw.mp4) khi mực nước dâng từ ~5% lên ~75–80% — không hề có độ nổi lên, nghiêng hay nhấp nhô tự nhiên. Ghi nhận phụ: dòng rót đã bắt đầu ngay từ 0.00s (không có 0.8s tĩnh ban đầu như prompt) và tiếng rót/ục nước ASMR khá lớn tiếp tục dưới end-card tĩnh trong ~3.55s–4.75s trước khi fade-out 0.35s cuối.",
        "timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 3.5,
            "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
            "observation_vi": "Kiểm chứng ở cả 8 FPS và 1 FPS high-res trên regen_raw.mp4 (0.00s–4.88s): toàn bộ 5 viên đá (bao gồm 2 viên trên cùng trái/phải và viên kim cương giữa) bị giữ cứng tại đúng vị trí dọc tương đối so với sọc cổ ly trong suốt quá trình rót; mực cà phê chỉ dâng lên ngập qua các viên đá thay vì đẩy chúng nổi/nhấp nhô lên (chuyển động khung hình chỉ là zoom-in nhẹ toàn bộ ly). Mực nước thì dâng mượt tỷ lệ thuận (~5% -> ~75% ở 3.38s, tới ~80% khi dòng nhỏ dần dừng ở 4.88s trong regen_raw.mp4)."
          },
          {
            "t_start": 0.0,
            "t_end": 0.8,
            "defect_code": "NONE_PHYSICS_NOTE",
            "observation_vi": "Ghi nhận nhỏ: video mở đầu đã rót ngay với ~5% cà phê ở đáy thay vì giữ tĩnh ~20% trong 0.0s–0.8s như prompt."
          },
          {
            "t_start": 3.54,
            "t_end": 5.1,
            "defect_code": "NONE_ENDCARD_CHECK",
            "observation_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) kiểm tra ở 24 FPS mượt sạch: fade-out 3.46s–3.50s, nghỉ thuần kem 3.54s–3.67s, fade-in 3.71s–3.79s, không chồng hình/ghosting. Logo VITA ROAST / ROASTED DAILY đúng mẫu gốc, pill ORDER NOW · VITAROAST.VN sắc nét. Âm thanh rõ sạch không pop/click (ghi nhận nhỏ tiếng rót ục ục tiếp tục dưới end-card tới ~4.75s)."
          }
        ],
        "summary_vi": "Fix (trung thực — sửa một phần): bảo toàn mực nước đã tiến bộ rõ rệt (dâng mượt tỷ lệ thuận, không chững khi rót mạnh, dòng thu nhỏ dừng gọn ở regen_raw.mp4), B-roll sạch hoàn toàn chữ/logo giả, chuyển cảnh dip-to-Oat-Cream và end-card ORDER NOW · VITAROAST.VN chuẩn xác. Vẫn chấm Fix (chưa Ship) vì cả 5 viên đá vẫn đứng yên/đóng băng dọc thành ly mà không nổi hay nhấp nhô khi mực cà phê dâng ngập (~5% → ~75–80%)."
      }
    ]
  },
  "pipeline_summary": {
    "schema_version": "1.1.0",
    "generated_at": "2026-12-24T10:34:53+07:00",
    "challenge": "Day 4 — Option A: Self-Correcting Branded Video Pipeline (Vita Roast)",
    "total_credits_spent_day4_cr": 7920.3,
    "critic_benchmark_summary": {
      "n_real_clips": 15,
      "human_rater_id": "phuc",
      "day3_static_8frame": {
        "n": 15,
        "binary_confusion_matrix": {
          "tp": 2,
          "fp": 8,
          "tn": 4,
          "fn": 1,
          "positive_class": "Ship"
        },
        "confusion_matrix_3x3_rows_human_cols_machine": {
          "Ship": {
            "Ship": 2,
            "Fix": 1,
            "Reject": 0
          },
          "Fix": {
            "Ship": 5,
            "Fix": 2,
            "Reject": 0
          },
          "Reject": {
            "Ship": 3,
            "Fix": 2,
            "Reject": 0
          }
        },
        "ship_precision": {
          "k": 2,
          "n": 10,
          "rate": 0.2,
          "ci95": [
            0.0567,
            0.5098
          ]
        },
        "ship_recall": {
          "k": 2,
          "n": 3,
          "rate": 0.6667,
          "ci95": [
            0.2077,
            0.9385
          ]
        },
        "specificity": {
          "k": 4,
          "n": 12,
          "rate": 0.3333,
          "ci95": [
            0.1381,
            0.6094
          ]
        },
        "false_positive_rate": {
          "k": 8,
          "n": 12,
          "rate": 0.6667,
          "ci95": [
            0.3906,
            0.8619
          ]
        },
        "npv": {
          "k": 4,
          "n": 5,
          "rate": 0.8,
          "ci95": [
            0.3755,
            0.9638
          ]
        },
        "binary_accuracy": {
          "k": 6,
          "n": 15,
          "rate": 0.4,
          "ci95": [
            0.1982,
            0.6425
          ]
        },
        "f1_ship": 0.3077,
        "exact_3way_agreement": {
          "k": 4,
          "n": 15,
          "rate": 0.2667,
          "ci95": [
            0.109,
            0.5195
          ]
        },
        "cohen_kappa_binary_ship": {
          "value": 0.0,
          "ci95_bootstrap": [
            -0.3636,
            0.3077
          ],
          "valid_bootstraps": 2000,
          "boots_dropped": 0
        },
        "cohen_kappa_3way_unweighted": {
          "value": -0.0312,
          "ci95_bootstrap": [
            -0.3,
            0.2258
          ],
          "valid_bootstraps": 2000,
          "boots_dropped": 0
        },
        "cohen_kappa_3way_linear_weighted": {
          "value": 0.0,
          "ci95_bootstrap": [
            -0.2353,
            0.2029
          ],
          "valid_bootstraps": 2000,
          "boots_dropped": 0
        }
      },
      "day4_8fps_raw_vlm": {
        "n": 15,
        "binary_confusion_matrix": {
          "tp": 1,
          "fp": 2,
          "tn": 10,
          "fn": 2,
          "positive_class": "Ship"
        },
        "confusion_matrix_3x3_rows_human_cols_machine": {
          "Ship": {
            "Ship": 1,
            "Fix": 2,
            "Reject": 0
          },
          "Fix": {
            "Ship": 2,
            "Fix": 1,
            "Reject": 4
          },
          "Reject": {
            "Ship": 0,
            "Fix": 1,
            "Reject": 4
          }
        },
        "ship_precision": {
          "k": 1,
          "n": 3,
          "rate": 0.3333,
          "ci95": [
            0.0615,
            0.7923
          ]
        },
        "ship_recall": {
          "k": 1,
          "n": 3,
          "rate": 0.3333,
          "ci95": [
            0.0615,
            0.7923
          ]
        },
        "specificity": {
          "k": 10,
          "n": 12,
          "rate": 0.8333,
          "ci95": [
            0.552,
            0.953
          ]
        },
        "false_positive_rate": {
          "k": 2,
          "n": 12,
          "rate": 0.1667,
          "ci95": [
            0.047,
            0.448
          ]
        },
        "npv": {
          "k": 10,
          "n": 12,
          "rate": 0.8333,
          "ci95": [
            0.552,
            0.953
          ]
        },
        "binary_accuracy": {
          "k": 11,
          "n": 15,
          "rate": 0.7333,
          "ci95": [
            0.4805,
            0.891
          ]
        },
        "f1_ship": 0.3333,
        "exact_3way_agreement": {
          "k": 6,
          "n": 15,
          "rate": 0.4,
          "ci95": [
            0.1982,
            0.6425
          ]
        },
        "cohen_kappa_binary_ship": {
          "value": 0.1667,
          "ci95_bootstrap": [
            -0.25,
            0.7059
          ],
          "valid_bootstraps": 1991,
          "boots_dropped": 9
        },
        "cohen_kappa_3way_unweighted": {
          "value": 0.0878,
          "ci95_bootstrap": [
            -0.25,
            0.4231
          ],
          "valid_bootstraps": 2000,
          "boots_dropped": 0
        },
        "cohen_kappa_3way_linear_weighted": {
          "value": 0.2781,
          "ci95_bootstrap": [
            -0.0773,
            0.5673
          ],
          "valid_bootstraps": 2000,
          "boots_dropped": 0
        }
      },
      "day4_8fps_clean_l1_l2": {
        "n": 15,
        "binary_confusion_matrix": {
          "tp": 2,
          "fp": 2,
          "tn": 10,
          "fn": 1,
          "positive_class": "Ship"
        },
        "confusion_matrix_3x3_rows_human_cols_machine": {
          "Ship": {
            "Ship": 2,
            "Fix": 1,
            "Reject": 0
          },
          "Fix": {
            "Ship": 2,
            "Fix": 2,
            "Reject": 3
          },
          "Reject": {
            "Ship": 0,
            "Fix": 1,
            "Reject": 4
          }
        },
        "ship_precision": {
          "k": 2,
          "n": 4,
          "rate": 0.5,
          "ci95": [
            0.15,
            0.85
          ]
        },
        "ship_recall": {
          "k": 2,
          "n": 3,
          "rate": 0.6667,
          "ci95": [
            0.2077,
            0.9385
          ]
        },
        "specificity": {
          "k": 10,
          "n": 12,
          "rate": 0.8333,
          "ci95": [
            0.552,
            0.953
          ]
        },
        "false_positive_rate": {
          "k": 2,
          "n": 12,
          "rate": 0.1667,
          "ci95": [
            0.047,
            0.448
          ]
        },
        "npv": {
          "k": 10,
          "n": 11,
          "rate": 0.9091,
          "ci95": [
            0.6226,
            0.9838
          ]
        },
        "binary_accuracy": {
          "k": 12,
          "n": 15,
          "rate": 0.8,
          "ci95": [
            0.5481,
            0.9295
          ]
        },
        "f1_ship": 0.5714,
        "exact_3way_agreement": {
          "k": 8,
          "n": 15,
          "rate": 0.5333,
          "ci95": [
            0.3012,
            0.7519
          ]
        },
        "cohen_kappa_binary_ship": {
          "value": 0.4444,
          "ci95_bootstrap": [
            -0.125,
            1.0
          ],
          "valid_bootstraps": 1991,
          "boots_dropped": 9
        },
        "cohen_kappa_3way_unweighted": {
          "value": 0.3,
          "ci95_bootstrap": [
            -0.0976,
            0.6667
          ],
          "valid_bootstraps": 2000,
          "boots_dropped": 0
        },
        "cohen_kappa_3way_linear_weighted": {
          "value": 0.4503,
          "ci95_bootstrap": [
            0.0571,
            0.7399
          ],
          "valid_bootstraps": 2000,
          "boots_dropped": 0
        }
      },
      "day3_8_false_positives_audit": {
        "caught_total": 6,
        "of_total": 8,
        "caught_temporal_physics_7": 5,
        "of_temporal_physics_7": 7
      },
      "cpprv_by_version": {
        "legacy": {
          "clips": 1,
          "total_credits_cr": 2500.0,
          "day3_ship": 0,
          "day3_cpprv_cr": null,
          "day4_raw_ship": 0,
          "day4_raw_cpprv_cr": null,
          "day4_clean_ship": 0,
          "day4_clean_cpprv_cr": null,
          "human_ship": 0,
          "human_cpprv_cr": null
        },
        "model_bench": {
          "clips": 5,
          "total_credits_cr": 16656.5,
          "day3_ship": 5,
          "day3_cpprv_cr": 3331.3,
          "day4_raw_ship": 2,
          "day4_raw_cpprv_cr": 8328.2,
          "day4_clean_ship": 2,
          "day4_clean_cpprv_cr": 8328.2,
          "human_ship": 0,
          "human_cpprv_cr": null
        },
        "raw_nosandbox": {
          "clips": 3,
          "total_credits_cr": 13374.5,
          "day3_ship": 0,
          "day3_cpprv_cr": null,
          "day4_raw_ship": 0,
          "day4_raw_cpprv_cr": null,
          "day4_clean_ship": 0,
          "day4_clean_cpprv_cr": null,
          "human_ship": 1,
          "human_cpprv_cr": 13374.5
        },
        "v1": {
          "clips": 3,
          "total_credits_cr": 13377.6,
          "day3_ship": 2,
          "day3_cpprv_cr": 6688.8,
          "day4_raw_ship": 0,
          "day4_raw_cpprv_cr": null,
          "day4_clean_ship": 0,
          "day4_clean_cpprv_cr": null,
          "human_ship": 0,
          "human_cpprv_cr": null
        },
        "v2": {
          "clips": 3,
          "total_credits_cr": 12263.4,
          "day3_ship": 3,
          "day3_cpprv_cr": 4087.8,
          "day4_raw_ship": 1,
          "day4_raw_cpprv_cr": 12263.4,
          "day4_clean_ship": 2,
          "day4_clean_cpprv_cr": 6131.7,
          "human_ship": 2,
          "human_cpprv_cr": 6131.7
        }
      }
    },
    "reverify_tier1_summary": {
      "n_checked": 4,
      "ship_count": 0,
      "fix_count": 4,
      "reject_count": 0
    },
    "reverify_tier2_summary": {
      "present": true,
      "n_checked": 2,
      "ship_count": 1,
      "fix_count": 1,
      "reject_count": 0
    },
    "cases": [
      {
        "case_id": "CASE01_R2_raw_B2",
        "brief_id": "B2",
        "final_status": "PASS_AUTO_REPAIRED",
        "total_runtime_sec": 12.771,
        "total_credits_cr": 0.0,
        "iter_count": 2,
        "iter0_l0": "FAIL",
        "iter0_l1": "WARN",
        "iter0_l2": "FAIL",
        "iter0_blocking_codes": [
          "L0_LUFS_FAIL",
          "L2_LOGO_INTEGRITY"
        ],
        "iter0_warn_codes": [
          "L1_LOGO_UNVERIFIED_OR_MODIFIED"
        ],
        "iter0_metrics": {
          "width": 1280,
          "height": 720,
          "fps": 24.0,
          "duration_sec": 5.042,
          "aspect_ratio": "16:9",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -26.84,
          "true_peak_dbtp": -3.09,
          "loudness_range_lu": 1.1,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": false,
          "logo_ncc_max": 0.5189,
          "logo_color_de2000": 29.64,
          "material_aware_de2000": 10.57,
          "off_brand_chroma_ratio": 0.0045,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "actions_taken": [
          "REPAIR_CANONICAL_ENDCARD",
          "REPAIR_LOUDNORM_2PASS"
        ],
        "final_l0": "PASS",
        "final_l1": "WARN",
        "final_blocking_codes": [],
        "final_metrics": {
          "width": 1280,
          "height": 720,
          "fps": 24.0,
          "duration_sec": 5.083,
          "aspect_ratio": "16:9",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.45,
          "true_peak_dbtp": -1.46,
          "loudness_range_lu": 1.5,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.9799,
          "logo_color_de2000": 0.49,
          "material_aware_de2000": 8.62,
          "off_brand_chroma_ratio": 0.0031,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "final_clip_path": "iter1_repaired.mp4",
        "post_repair_8fps_critic": {
          "case_id": "CASE01_R2_raw_B2",
          "verdict": "Fix",
          "defect_codes": [
            "L2_LOGO_INTEGRITY"
          ],
          "transition_smooth_ok": true,
          "audio_pleasant_ok": true,
          "endcard_exact_ok": true,
          "residual_broll_defects_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) đã triệt tiêu hoàn toàn lỗi L2_TRANSITION_OVERLAP: B-roll mờ dần qua nền kem (0.00s–3.42s nguyên vẹn, fade-out tại ~3.46s–3.50s), nghỉ thuần màu #FAF5EC trong khoảng ~3.54s–3.67s rồi fade-in end-card chuẩn từ ~3.71s–3.79s, không hề chồng hai logo. Tuy nhiên đoạn B-roll gốc vẫn còn sót logo giả kiểu chữ nghiêng/serif \"Vita Roast\" (pill xanh thiếu viền cam đồng, hạt cà phê đặt chéo không vòng tròn/vạch dọc, thiếu \"ROASTED DAILY\") đóng cứng ở góc trên trái suốt 0.00s–3.50s; riêng frame fade-out 3.50s lộ rất mờ vài nét chữ \"TED D\" của end-card cũ nằm sẵn cuối source gốc (không chồng với end-card mới). Vật lý rót V60, bọt bloom và hơi nước tự nhiên; đáy bình bị crop khi zoom-in sau 0.75s. Âm thanh guitar mộc + tiếng rót êm mượt (2 tiếng gõ nhẹ gỗ/gốm quanh ~4.0s–4.2s), không rè/vỡ/nổ tiếng.",
          "timestamped_evidence": [
            {
              "t_start": 0.0,
              "t_end": 3.5,
              "defect_code": "L2_LOGO_INTEGRITY",
              "observation_vi": "Logo giả \"Vita Roast\" kiểu chữ nghiêng/serif (thiếu viền cam, thiếu vòng tròn bao hạt cà phê, thiếu vạch dọc và phụ đề ROASTED DAILY) vẫn nằm cố định ở góc trên trái suốt đoạn B-roll cho tới khi fade về nền kem."
            },
            {
              "t_start": 3.54,
              "t_end": 3.67,
              "defect_code": "NONE_TRANSITION_CHECK",
              "observation_vi": "Kiểm chứng dip-to-Oat-Cream (#FAF5EC): frame thuần kem sạch tuyệt đối, không còn ghosting hay chồng chéo hai logo/chữ cũ–mới. L2_TRANSITION_OVERLAP đã được xử lý triệt để (riêng frame fade-out 3.50s thoáng thấy chữ mờ \"TED D\" của source gốc trước khi tắt hẳn về kem)."
            }
          ],
          "summary_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) đã xóa sạch lỗi chồng logo/chữ (L2_TRANSITION_OVERLAP), end-card 3.79s–4.88s đúng tuyệt đối logo gốc và sắc nét chữ ROASTED DAILY, âm thanh mượt dễ chịu. Vẫn cần Fix trung thực vì B-roll 0.00s–3.50s còn đóng cứng logo giả \"Vita Roast\"."
        }
      },
      {
        "case_id": "CASE02_R3_raw_B3",
        "brief_id": "B3",
        "final_status": "PASS_AUTO_REPAIRED",
        "total_runtime_sec": 19.081,
        "total_credits_cr": 0.0,
        "iter_count": 2,
        "iter0_l0": "WARN",
        "iter0_l1": "WARN",
        "iter0_l2": "FAIL",
        "iter0_blocking_codes": [
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "iter0_warn_codes": [
          "L0_LUFS_WARN",
          "L1_LOGO_UNVERIFIED_OR_MODIFIED"
        ],
        "iter0_metrics": {
          "width": 960,
          "height": 960,
          "fps": 24.0,
          "duration_sec": 5.042,
          "aspect_ratio": "1:1",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -21.38,
          "true_peak_dbtp": -9.18,
          "loudness_range_lu": 1.8,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": false,
          "logo_ncc_max": 0.5165,
          "logo_color_de2000": 31.56,
          "material_aware_de2000": 8.94,
          "off_brand_chroma_ratio": 0.0166,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "actions_taken": [
          "REPAIR_CANONICAL_ENDCARD",
          "REPAIR_LOUDNORM_2PASS"
        ],
        "final_l0": "PASS",
        "final_l1": "WARN",
        "final_blocking_codes": [],
        "final_metrics": {
          "width": 960,
          "height": 960,
          "fps": 24.0,
          "duration_sec": 5.083,
          "aspect_ratio": "1:1",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.03,
          "true_peak_dbtp": -3.84,
          "loudness_range_lu": 1.8,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.8705,
          "logo_color_de2000": 0.86,
          "material_aware_de2000": 7.11,
          "off_brand_chroma_ratio": 0.0125,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "final_clip_path": "iter1_repaired.mp4",
        "post_repair_8fps_critic": {
          "case_id": "CASE02_R3_raw_B3",
          "verdict": "Fix",
          "defect_codes": [
            "L2_LOGO_INTEGRITY",
            "L2_COPY_TEXT_LEGIBILITY"
          ],
          "transition_smooth_ok": true,
          "audio_pleasant_ok": true,
          "endcard_exact_ok": true,
          "residual_broll_defects_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) mượt và đã triệt tiêu hoàn toàn lỗi L2_TRANSITION_OVERLAP: fade-out tại ~3.46s–3.50s, nghỉ thuần nền kem #FAF5EC trong ~3.54s–3.67s, rồi fade-in end-card chuẩn từ ~3.71s–3.79s (không chồng logo giả, chữ trùng hay nhãn túi). Tuy nhiên đoạn 0.00s–3.50s vẫn còn 3 lỗi đóng cứng nghiêm trọng: (1) logo pill giả phía trên giữa (thiếu viền cam đồng, hạt cà phê trơn không vòng tròn/vạch chia, thiếu \"ROASTED DAILY\"); (2) chữ \"VITA ROAST\" trắng lớn lặp lại fade-in ở cạnh dưới hộp từ 0.75s–0.88s đến 3.50s; (3) nhãn túi cà phê kraft in chữ AI méo/sai (trông như \"VITARUST\"/\"VITARDST\" viết dính nhau, dòng phụ và chữ mô tả li ti nhòe không đọc được). Khói nóng từ cốc tự nhiên, nhạc hộp nhạc Giáng sinh êm mượt xuyên suốt, không pop/click.",
          "timestamped_evidence": [
            {
              "t_start": 0.0,
              "t_end": 3.5,
              "defect_code": "L2_LOGO_INTEGRITY",
              "observation_vi": "Pill logo giả \"VITA ROAST\" phía trên giữa thiếu viền cam đồng, icon hạt cà phê trơn không vòng tròn/vạch chia và thiếu dòng ROASTED DAILY."
            },
            {
              "t_start": 0.0,
              "t_end": 3.5,
              "defect_code": "L2_COPY_TEXT_LEGIBILITY",
              "observation_vi": "Nhãn trên túi cà phê kraft trong hộp quà chứa chữ AI giả/méo (\"VITARUST\"/\"VITARDST\" viết dính nhau, chữ phụ và mô tả li ti mờ nhòe hoàn toàn không đọc được)."
            },
            {
              "t_start": 0.75,
              "t_end": 3.5,
              "defect_code": "L2_COPY_TEXT_LEGIBILITY",
              "observation_vi": "Chữ trắng lớn \"VITA ROAST\" fade-in từ ~0.75s–0.88s và nằm cố định ở cạnh dưới hộp tới lúc tắt về kem, gây trùng lặp tên thương hiệu với pill phía trên."
            },
            {
              "t_start": 3.54,
              "t_end": 3.67,
              "defect_code": "NONE_TRANSITION_CHECK",
              "observation_vi": "Kiểm chứng dip-to-Oat-Cream (#FAF5EC): khoảng nghỉ thuần kem hoàn toàn sạch, không còn chồng logo cũ/mới, chữ trùng hay nhãn túi khi sang end-card. L2_TRANSITION_OVERLAP đã được xử lý triệt để."
            }
          ],
          "summary_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) đã triệt tiêu hoàn toàn L2_TRANSITION_OVERLAP; end-card 3.79s–5.00s chuẩn logo gốc, rõ chữ GIFT BOX 20% OFF và nhạc nền lễ hội êm tai. Vẫn cần Fix trung thực vì B-roll 0.00s–3.50s giữ nguyên logo giả, chữ trùng \"VITA ROAST\" và nhãn túi AI pseudo-text."
        }
      },
      {
        "case_id": "CASE03_R1_raw_B1",
        "brief_id": "B1",
        "final_status": "ESCALATED_TO_HUMAN",
        "total_runtime_sec": 25.626,
        "total_credits_cr": 0.0,
        "iter_count": 2,
        "iter0_l0": "PASS",
        "iter0_l1": "FAIL",
        "iter0_l2": "NOT_RUN",
        "iter0_blocking_codes": [
          "ASSET_RATIO_GT_2_5",
          "L1_LOGO_SAFEZONE_OR_MARGIN",
          "L1_SAFEZONE_COLLISION"
        ],
        "iter0_warn_codes": [
          "L1_PALETTE_WARN"
        ],
        "iter0_metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.042,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.62,
          "true_peak_dbtp": -3.82,
          "loudness_range_lu": 0.8,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": true,
          "logo_detected": true,
          "logo_ncc_max": 0.702,
          "logo_color_de2000": 3.55,
          "material_aware_de2000": 9.21,
          "off_brand_chroma_ratio": 0.1214,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "actions_taken": [
          "PREFLIGHT_PAD_LOGO",
          "REPAIR_CANONICAL_ENDCARD"
        ],
        "final_l0": "PASS",
        "final_l1": "FAIL",
        "final_blocking_codes": [
          "L1_LOGO_SAFEZONE_OR_MARGIN",
          "L1_SAFEZONE_COLLISION"
        ],
        "final_metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.042,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.82,
          "true_peak_dbtp": -3.83,
          "loudness_range_lu": 1.1,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": true,
          "logo_detected": true,
          "logo_ncc_max": 0.7011,
          "logo_color_de2000": 3.64,
          "material_aware_de2000": 7.55,
          "off_brand_chroma_ratio": 0.0812,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "final_clip_path": "iter1_repaired.mp4",
        "post_repair_8fps_critic": null
      },
      {
        "case_id": "CASE03B_P02_SAFEZONE_REPAIR",
        "brief_id": "B1",
        "final_status": "PASS_AUTO_REPAIRED",
        "total_runtime_sec": 23.004,
        "total_credits_cr": 0.0,
        "iter_count": 2,
        "iter0_l0": "PASS",
        "iter0_l1": "FAIL",
        "iter0_l2": "NOT_RUN",
        "iter0_blocking_codes": [
          "L1_SAFEZONE_COLLISION"
        ],
        "iter0_warn_codes": [],
        "iter0_metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.03,
          "true_peak_dbtp": -2.74,
          "loudness_range_lu": 1.3,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 1446,
          "hud_overlay_ratio": 0.0154,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.73,
          "logo_color_de2000": 1.62,
          "material_aware_de2000": 6.17,
          "off_brand_chroma_ratio": 0.0321,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "actions_taken": [
          "REPAIR_CANONICAL_ENDCARD"
        ],
        "final_l0": "PASS",
        "final_l1": "PASS",
        "final_blocking_codes": [],
        "final_metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.38,
          "true_peak_dbtp": -2.84,
          "loudness_range_lu": 2.0,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.7252,
          "logo_color_de2000": 1.79,
          "material_aware_de2000": 3.77,
          "off_brand_chroma_ratio": 0.0257,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "final_clip_path": "iter1_repaired.mp4",
        "post_repair_8fps_critic": {
          "case_id": "CASE03B_P02_SAFEZONE_REPAIR",
          "verdict": "Fix",
          "defect_codes": [
            "L2_COPY_TEXT_LEGIBILITY",
            "L2_SAFE_ZONE_OVERLAY"
          ],
          "transition_smooth_ok": true,
          "audio_pleasant_ok": true,
          "endcard_exact_ok": true,
          "residual_broll_defects_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) rất sạch và đã triệt tiêu hoàn toàn lỗi L2_TRANSITION_OVERLAP: fade-out mượt tại ~3.46s–3.50s, nghỉ thuần màu #FAF5EC trong ~3.54s–3.67s, rồi fade-in end-card chuẩn từ ~3.71s–3.79s (không chồng hai logo hay ba CTA cùng lúc). Tuy nhiên đoạn 0.00s–3.50s vẫn giữ nguyên các lỗi đóng cứng trong B-roll: logo pill phía trên đúng mẫu chuẩn nhưng đè trực tiếp lên miệng ly và đá viên; pill cam \"ORDER NOW · VITAROAST.VN\" cắt ngang thân ly dưới; banner xanh lớn viền cam \"ORDER NOW!\" vẫn chiếm trọn vùng safe-zone đáy TikTok và lặp thông điệp sát ngay dưới pill cam. Vật lý rót cold brew sạch (không nhỏ giọt trước 0.75s, mực nước dâng đều tới ~85–90% ở 3.38s), âm thanh guitar lo-fi + tiếng rót mượt, không pop/click.",
          "timestamped_evidence": [
            {
              "t_start": 0.0,
              "t_end": 3.5,
              "defect_code": "L2_SAFE_ZONE_OVERLAY",
              "observation_vi": "Banner chữ nhật xanh đậm viền cam \"ORDER NOW!\" cỡ lớn chiếm vùng safe-zone đáy TikTok suốt B-roll; logo chuẩn và pill cam cũng đè trực tiếp lên miệng ly, đá viên và thân ly sản phẩm."
            },
            {
              "t_start": 0.0,
              "t_end": 3.5,
              "defect_code": "L2_COPY_TEXT_LEGIBILITY",
              "observation_vi": "Hai CTA chồng sát và trùng thông điệp suốt 0.00s–3.50s: pill cam \"ORDER NOW · VITAROAST.VN\" nằm ngay phía trên banner xanh lớn \"ORDER NOW!\"."
            },
            {
              "t_start": 3.54,
              "t_end": 3.67,
              "defect_code": "NONE_TRANSITION_CHECK",
              "observation_vi": "Kiểm chứng dip-to-Oat-Cream (#FAF5EC): khoảng nghỉ thuần kem sạch tuyệt đối, không còn chồng 2 logo hay 3 CTA khi chuyển sang end-card. L2_TRANSITION_OVERLAP đã được xử lý triệt để."
            }
          ],
          "summary_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) đã triệt tiêu hoàn toàn L2_TRANSITION_OVERLAP; end-card 3.79s–5.00s chuẩn Oat Cream #FAF5EC, logo đúng mẫu và chữ ORDER NOW · VITAROAST.VN sắc nét gọn safe-zone, âm thanh mượt. Vẫn cần Fix trung thực vì B-roll 0.00s–3.50s chưa gỡ banner xanh \"ORDER NOW!\" trùng CTA và che safe-zone."
        }
      },
      {
        "case_id": "CASE04_P01_MUTE_AUDIO",
        "brief_id": "B1",
        "final_status": "PASS_AUTO_REPAIRED",
        "total_runtime_sec": 25.252,
        "total_credits_cr": 0.0,
        "iter_count": 2,
        "iter0_l0": "FAIL",
        "iter0_l1": "PASS",
        "iter0_l2": "NOT_RUN",
        "iter0_blocking_codes": [
          "L0_NO_AUDIO"
        ],
        "iter0_warn_codes": [],
        "iter0_metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": false,
          "integrated_lufs": null,
          "true_peak_dbtp": null,
          "loudness_range_lu": null,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.7297,
          "logo_color_de2000": 1.41,
          "material_aware_de2000": 8.66,
          "off_brand_chroma_ratio": 0.0321,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "actions_taken": [
          "REPAIR_SYNTH_MUSIC_BED"
        ],
        "final_l0": "PASS",
        "final_l1": "PASS",
        "final_blocking_codes": [],
        "final_metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.01,
          "true_peak_dbtp": -5.99,
          "loudness_range_lu": 0.9,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.7305,
          "logo_color_de2000": 1.64,
          "material_aware_de2000": 8.7,
          "off_brand_chroma_ratio": 0.0321,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "final_clip_path": "iter1_repaired.mp4",
        "post_repair_8fps_critic": {
          "case_id": "CASE04_P01_MUTE_AUDIO",
          "verdict": "Fix",
          "defect_codes": [
            "L2_ENDCARD_MISSING",
            "L2_SAFE_ZONE_OVERLAY"
          ],
          "transition_smooth_ok": false,
          "audio_pleasant_ok": true,
          "endcard_exact_ok": false,
          "residual_broll_defects_vi": "Bản sửa âm thanh rất tốt: nhạc điện tử/electric piano lo-fi ấm áp vang đều, mượt từ 0.00s–4.88s, không im lặng, không rè hay cắt cụt. Logo pill chuẩn sắc nét, chữ \"ORDER NOW · VITAROAST.VN\" chính xác và không có banner \"ORDER NOW!\" trùng lặp. Vật lý rót hợp lý (không rỏ giọt trước 0.75s, mực cà phê dâng liên tục tới gần miệng ly ở 4.50s–4.88s khi dòng rót thu hẹp dần, viên đá trên nhích lên nhẹ). Tuy nhiên video hoàn toàn không có chuyển cảnh và thiếu end-card chuẩn Oat Cream #FAF5EC ở 3.5s–5.0s; đồng thời logo và pill cam nằm đè trực tiếp lên miệng ly/thân ly suốt cả 5 giây.",
          "timestamped_evidence": [
            {
              "t_start": 0.0,
              "t_end": 4.88,
              "defect_code": "L2_SAFE_ZONE_OVERLAY",
              "observation_vi": "Logo pill VITA ROAST che trực tiếp miệng ly/viên đá phía trên và pill cam \"ORDER NOW · VITAROAST.VN\" cắt ngang thân ly dưới trong toàn bộ 5 giây video."
            },
            {
              "t_start": 3.5,
              "t_end": 4.88,
              "defect_code": "L2_ENDCARD_MISSING",
              "observation_vi": "Không có transition ở 3.3s–4.0s và hoàn toàn thiếu end-card chuẩn nền Oat Cream #FAF5EC; cảnh rót cold brew chạy thẳng đến frame cuối 4.875s."
            }
          ],
          "summary_vi": "Phần sửa âm thanh đạt tốt (nhạc nền êm mượt, không lỗi), logo đúng chuẩn và chữ ORDER NOW · VITAROAST.VN rõ ràng, vật lý rót tự nhiên. Tuy nhiên vẫn cần Fix vì thiếu hoàn toàn end-card chuẩn Oat Cream #FAF5EC ở 3.5s–5.0s và các pill overlay che trực tiếp lên ly sản phẩm chính."
        }
      },
      {
        "case_id": "CASE05_P04_WATERMARK_ESCALATE",
        "brief_id": "B2",
        "final_status": "ESCALATED_TO_HUMAN",
        "total_runtime_sec": 5.89,
        "total_credits_cr": 0.0,
        "iter_count": 1,
        "iter0_l0": "PASS",
        "iter0_l1": "FAIL",
        "iter0_l2": "NOT_RUN",
        "iter0_blocking_codes": [
          "L1_CORNER_WATERMARK"
        ],
        "iter0_warn_codes": [],
        "iter0_metrics": {
          "width": 1280,
          "height": 720,
          "fps": 24.0,
          "duration_sec": 5.0,
          "aspect_ratio": "16:9",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.0,
          "true_peak_dbtp": -3.74,
          "loudness_range_lu": 1.6,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.8467,
          "logo_color_de2000": 20.28,
          "material_aware_de2000": 7.37,
          "off_brand_chroma_ratio": 0.0,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "actions_taken": [
          "ESCALATE_WATERMARK_NO_HACK"
        ],
        "final_l0": "PASS",
        "final_l1": "FAIL",
        "final_blocking_codes": [
          "L1_CORNER_WATERMARK"
        ],
        "final_metrics": {
          "width": 1280,
          "height": 720,
          "fps": 24.0,
          "duration_sec": 5.0,
          "aspect_ratio": "16:9",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.0,
          "true_peak_dbtp": -3.74,
          "loudness_range_lu": 1.6,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.8467,
          "logo_color_de2000": 20.28,
          "material_aware_de2000": 7.37,
          "off_brand_chroma_ratio": 0.0,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "final_clip_path": "iter0_input.mp4",
        "post_repair_8fps_critic": null
      },
      {
        "case_id": "CASE06_M5_PHYSICS",
        "brief_id": "B2",
        "final_status": "PASS_AUTO_REPAIRED",
        "total_runtime_sec": 18.233,
        "total_credits_cr": 4033.3,
        "iter_count": 3,
        "iter0_l0": "PASS",
        "iter0_l1": "PASS",
        "iter0_l2": "FAIL",
        "iter0_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "iter0_warn_codes": [],
        "iter0_metrics": {
          "width": 1280,
          "height": 720,
          "fps": 30.0,
          "duration_sec": 5.0,
          "aspect_ratio": "16:9",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -15.99,
          "true_peak_dbtp": -3.84,
          "loudness_range_lu": 0.6,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.8522,
          "logo_color_de2000": 0.98,
          "material_aware_de2000": 9.31,
          "off_brand_chroma_ratio": 0.0225,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "actions_taken": [
          "PREFLIGHT_PAD_LOGO",
          "REPAIR_CANONICAL_ENDCARD",
          "REPAIR_LOUDNORM_2PASS"
        ],
        "final_l0": "PASS",
        "final_l1": "WARN",
        "final_blocking_codes": [],
        "final_metrics": {
          "width": 1280,
          "height": 720,
          "fps": 24.0,
          "duration_sec": 5.083,
          "aspect_ratio": "16:9",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.96,
          "true_peak_dbtp": -1.21,
          "loudness_range_lu": 13.4,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.9761,
          "logo_color_de2000": 0.49,
          "material_aware_de2000": 7.12,
          "off_brand_chroma_ratio": 0.0016,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "final_clip_path": "iter2_final.mp4",
        "post_repair_8fps_critic": {
          "case_id": "CASE06_M5_PHYSICS",
          "verdict": "Ship",
          "defect_codes": [],
          "transition_smooth_ok": true,
          "audio_pleasant_ok": true,
          "endcard_exact_ok": true,
          "physics_fixed_ok": true,
          "residual_broll_defects_vi": "Không có lỗi chặn hay lỗi vật lý/thương hiệu trong B-roll 0.00s–3.50s (sạch hoàn toàn logo giả, chữ rác hay watermark). Ghi nhận nhỏ không chặn: tiếng nước rót/nhỏ giọt ASMR vẫn tiếp tục đều dưới nền end-card tĩnh trong khoảng ~3.55s–4.75s trước khi fade-out 0.35s cuối.",
          "timestamped_evidence": [
            {
              "t_start": 0.0,
              "t_end": 1.0,
              "defect_code": "NONE_PHYSICS_CHECK",
              "observation_vi": "Đạt vật lý nhân quả: bình thủy tinh trong suốt bên dưới V60 hoàn toàn khô ráo và rỗng 100%, bột cà phê khô, vòi ấm đứng yên chưa rót, không hề có giọt chảy sớm."
            },
            {
              "t_start": 1.13,
              "t_end": 2.25,
              "defect_code": "NONE_PHYSICS_CHECK",
              "observation_vi": "Nước nóng bắt đầu chảy từ vòi ấm lúc ~1.13s vào tâm bột cà phê, vùng ẩm và bọt bloom loang tự nhiên; bình thủy tinh vẫn khô ráo hoàn toàn trong khoảng ngấm nước (~1.25s độ trễ lọc thực tế)."
            },
            {
              "t_start": 2.38,
              "t_end": 3.5,
              "defect_code": "NONE_PHYSICS_CHECK",
              "observation_vi": "Chỉ sau khi nước bão hòa bột cà phê mới xuất hiện dòng cà phê màu hổ phách nhỏ xuống bình lúc ~2.38s–2.50s; mực cà phê dâng liên tục, gợn sóng đồng tâm và ánh sáng xuyên thủy tinh tự nhiên (kiểm chứng thêm regen_raw.mp4 tới 4.88s vẫn tăng đều tự nhiên). Không còn chữ/logo lỗi trong B-roll."
            },
            {
              "t_start": 3.54,
              "t_end": 5.1,
              "defect_code": "NONE_ENDCARD_CHECK",
              "observation_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) kiểm tra ở 24 FPS rất mượt: fade-out 3.46s–3.50s, nghỉ thuần kem #FAF5EC trong 3.54s–3.67s, fade-in 3.71s–3.79s, không chồng hình/ghosting. Logo chính thức VITA ROAST / ROASTED DAILY trùng khớp mẫu gốc và pill ROASTED DAILY sắc nét. Ghi nhận nhỏ: tiếng rót tiếp tục đến ~4.75s mới fade-out cuối."
            }
          ],
          "summary_vi": "Ship — Sửa vật lý nhân quả thành công trọn vẹn: bình rỗng khô 100% suốt 0.00s–1.00s, nước chảy từ ~1.13s rồi mới nhỏ cà phê hổ phách từ ~2.38s–2.50s, mực nước dâng tự nhiên, B-roll sạch tuyệt đối. Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) mượt, logo chuẩn gốc và chữ ROASTED DAILY sắc nét, âm thanh ASMR sạch (chỉ còn ghi nhận nhỏ tiếng rót chạy dưới end-card tới ~4.75s)."
        }
      },
      {
        "case_id": "CASE07_B1_LIQUID",
        "brief_id": "B1",
        "final_status": "PASS_AUTO_REPAIRED",
        "total_runtime_sec": 33.25,
        "total_credits_cr": 3887.0,
        "iter_count": 3,
        "iter0_l0": "PASS",
        "iter0_l1": "PASS",
        "iter0_l2": "FAIL",
        "iter0_blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "iter0_warn_codes": [],
        "iter0_metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.03,
          "true_peak_dbtp": -2.74,
          "loudness_range_lu": 1.3,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.7297,
          "logo_color_de2000": 1.41,
          "material_aware_de2000": 8.66,
          "off_brand_chroma_ratio": 0.0321,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "actions_taken": [
          "PREFLIGHT_PAD_LOGO",
          "REPAIR_CANONICAL_ENDCARD",
          "REPAIR_LOUDNORM_2PASS"
        ],
        "final_l0": "WARN",
        "final_l1": "PASS",
        "final_blocking_codes": [],
        "final_metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.083,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -17.48,
          "true_peak_dbtp": -0.86,
          "loudness_range_lu": 2.0,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.6249,
          "logo_color_de2000": 1.79,
          "material_aware_de2000": 8.51,
          "off_brand_chroma_ratio": 0.032,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "final_clip_path": "iter2_final.mp4",
        "post_repair_8fps_critic": {
          "case_id": "CASE07_B1_LIQUID",
          "verdict": "Fix",
          "defect_codes": [
            "L2_CAUSAL_PHYSICS_FAIL"
          ],
          "transition_smooth_ok": true,
          "audio_pleasant_ok": true,
          "endcard_exact_ok": true,
          "physics_fixed_ok": false,
          "residual_broll_defects_vi": "Đã cải thiện rõ rệt phần bảo toàn thể tích (mực cold brew dâng đều, tỷ lệ thuận với dòng rót và không còn chững mức khi đang rót mạnh) đồng thời B-roll sạch 100% không logo/chữ giả. Tuy nhiên chưa đạt kiểm định lực đẩy Ác-si-mét: cả 5 viên đá gần như đứng bất động/đóng băng ở cùng tọa độ dọc so với vành ly từ 0.00s tới 3.38s (và tới 4.88s trong regen_raw.mp4) khi mực nước dâng từ ~5% lên ~75–80% — không hề có độ nổi lên, nghiêng hay nhấp nhô tự nhiên. Ghi nhận phụ: dòng rót đã bắt đầu ngay từ 0.00s (không có 0.8s tĩnh ban đầu như prompt) và tiếng rót/ục nước ASMR khá lớn tiếp tục dưới end-card tĩnh trong ~3.55s–4.75s trước khi fade-out 0.35s cuối.",
          "timestamped_evidence": [
            {
              "t_start": 0.0,
              "t_end": 3.5,
              "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
              "observation_vi": "Kiểm chứng ở cả 8 FPS và 1 FPS high-res trên regen_raw.mp4 (0.00s–4.88s): toàn bộ 5 viên đá (bao gồm 2 viên trên cùng trái/phải và viên kim cương giữa) bị giữ cứng tại đúng vị trí dọc tương đối so với sọc cổ ly trong suốt quá trình rót; mực cà phê chỉ dâng lên ngập qua các viên đá thay vì đẩy chúng nổi/nhấp nhô lên (chuyển động khung hình chỉ là zoom-in nhẹ toàn bộ ly). Mực nước thì dâng mượt tỷ lệ thuận (~5% -> ~75% ở 3.38s, tới ~80% khi dòng nhỏ dần dừng ở 4.88s trong regen_raw.mp4)."
            },
            {
              "t_start": 0.0,
              "t_end": 0.8,
              "defect_code": "NONE_PHYSICS_NOTE",
              "observation_vi": "Ghi nhận nhỏ: video mở đầu đã rót ngay với ~5% cà phê ở đáy thay vì giữ tĩnh ~20% trong 0.0s–0.8s như prompt."
            },
            {
              "t_start": 3.54,
              "t_end": 5.1,
              "defect_code": "NONE_ENDCARD_CHECK",
              "observation_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) kiểm tra ở 24 FPS mượt sạch: fade-out 3.46s–3.50s, nghỉ thuần kem 3.54s–3.67s, fade-in 3.71s–3.79s, không chồng hình/ghosting. Logo VITA ROAST / ROASTED DAILY đúng mẫu gốc, pill ORDER NOW · VITAROAST.VN sắc nét. Âm thanh rõ sạch không pop/click (ghi nhận nhỏ tiếng rót ục ục tiếp tục dưới end-card tới ~4.75s)."
            }
          ],
          "summary_vi": "Fix (trung thực — sửa một phần): bảo toàn mực nước đã tiến bộ rõ rệt (dâng mượt tỷ lệ thuận, không chững khi rót mạnh, dòng thu nhỏ dừng gọn ở regen_raw.mp4), B-roll sạch hoàn toàn chữ/logo giả, chuyển cảnh dip-to-Oat-Cream và end-card ORDER NOW · VITAROAST.VN chuẩn xác. Vẫn chấm Fix (chưa Ship) vì cả 5 viên đá vẫn đứng yên/đóng băng dọc thành ly mà không nổi hay nhấp nhô khi mực cà phê dâng ngập (~5% → ~75–80%)."
        }
      }
    ]
  },
  "cases": [
    {
      "case_id": "CASE01_R2_raw_B2",
      "short_id": "CASE01",
      "brief_id": "B2",
      "category": "tier1",
      "tier_label": "Tier 1 · 0 cr",
      "aspect_ratio": "16:9",
      "platform": "YouTube",
      "cta_text": "ROASTED DAILY",
      "title_vi": "YouTube Pour-Over — Âm lượng nhỏ + logo AI vẽ sai",
      "safe_zone": {
        "platform": "YouTube",
        "top": 0.05,
        "bottom": 0.05,
        "left": 0.05,
        "right": 0.05
      },
      "final_status": "PASS_AUTO_REPAIRED",
      "final_publish_ready_l0_l1_l2": true,
      "l2_reverification_present": true,
      "total_runtime_sec": 12.771,
      "total_credits_cr": 0.0,
      "iter_count": 2,
      "transition_type": "dip_to_oat_cream",
      "actions_taken": [
        "REPAIR_CANONICAL_ENDCARD",
        "REPAIR_LOUDNORM_2PASS"
      ],
      "iter0": {
        "l0_status": "FAIL",
        "l1_status": "WARN",
        "l2_status": "FAIL",
        "machine_decision": "Fix",
        "blocking_codes": [
          "L0_LUFS_FAIL",
          "L2_LOGO_INTEGRITY"
        ],
        "warn_codes": [
          "L1_LOGO_UNVERIFIED_OR_MODIFIED"
        ],
        "metrics": {
          "width": 1280,
          "height": 720,
          "fps": 24.0,
          "duration_sec": 5.042,
          "aspect_ratio": "16:9",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -26.84,
          "true_peak_dbtp": -3.09,
          "loudness_range_lu": 1.1,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": false,
          "logo_ncc_max": 0.5189,
          "logo_color_de2000": 29.64,
          "material_aware_de2000": 10.57,
          "off_brand_chroma_ratio": 0.0045,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "l2_evidence": [
          {
            "t_start": 3.5,
            "t_end": 5.0,
            "defect_code": "L2_LOGO_INTEGRITY",
            "observation_vi": "Logo AI tự vẽ lại dạng chữ viết tay cursive khác logo chính thức Vita Roast (Day 3 NCC=0.52)."
          }
        ],
        "l2_summary_vi": "B-roll đẹp nhưng logo bị AI vẽ lại và âm lượng quá nhỏ (-26.84 LUFS).",
        "ffprobe": {
          "width": 1280,
          "height": 720,
          "fps": 24.0,
          "duration_sec": 5.0417,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 32000
        }
      },
      "final": {
        "l0_status": "PASS",
        "l1_status": "WARN",
        "l2_status": "Fix",
        "machine_decision": "Ship",
        "blocking_codes": [],
        "warn_codes": [
          "L1_TEMPORAL_FLICKER_WARN"
        ],
        "metrics": {
          "width": 1280,
          "height": 720,
          "fps": 24.0,
          "duration_sec": 5.083,
          "aspect_ratio": "16:9",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.45,
          "true_peak_dbtp": -1.46,
          "loudness_range_lu": 1.5,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.9799,
          "logo_color_de2000": 0.49,
          "material_aware_de2000": 8.62,
          "off_brand_chroma_ratio": 0.0031,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "ffprobe": {
          "width": 1280,
          "height": 720,
          "fps": 24.0,
          "duration_sec": 5.0833,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000
        },
        "executed_ops": [
          {
            "action_id": "REPAIR_CANONICAL_ENDCARD",
            "tier": 1,
            "result": {
              "op": "REPAIR_CANONICAL_ENDCARD",
              "transition": "dip_to_oat_cream",
              "dip_color": "#FAF5EC",
              "dip_out_sec": 0.12,
              "dip_in_sec": 0.12,
              "dip_out_start_sec": 3.43,
              "broll_end_sec": 3.55,
              "card_start_sec": 3.592,
              "solid_hold_sec": 0.042,
              "fade_sec": 0.12,
              "total_duration_sec": 5.042,
              "resolution": "1280x720",
              "fps": 24.0,
              "endcard": {
                "endcard_png": "endcard.png",
                "safe_box_px": [
                  85,
                  57,
                  1195,
                  663
                ],
                "logo_bbox_px": [
                  407,
                  199,
                  873,
                  374
                ],
                "cta_pill_bbox_px": [
                  410,
                  439,
                  870,
                  521
                ],
                "cta_text": "ROASTED DAILY",
                "font_size_px": 44
              }
            }
          },
          {
            "action_id": "REPAIR_LOUDNORM_2PASS",
            "tier": 1,
            "result": {
              "op": "REPAIR_LOUDNORM_2PASS",
              "measured_input_i": "-27.09",
              "measured_input_tp": "-3.07",
              "target_lufs": -16.0,
              "target_tp": -1.5
            }
          }
        ]
      },
      "media": {
        "before": "media/CASE01_before.mp4",
        "after": "media/CASE01_after.mp4",
        "regen_raw": null,
        "before_info": {
          "width": 1280,
          "height": 720,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0417,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 958377
        },
        "after_info": {
          "width": 1280,
          "height": 720,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0833,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 729771
        },
        "regen_raw_info": null
      },
      "post_repair_critic": {
        "case_id": "CASE01_R2_raw_B2",
        "verdict": "Fix",
        "defect_codes": [
          "L2_LOGO_INTEGRITY"
        ],
        "transition_smooth_ok": true,
        "audio_pleasant_ok": true,
        "endcard_exact_ok": true,
        "residual_broll_defects_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) đã triệt tiêu hoàn toàn lỗi L2_TRANSITION_OVERLAP: B-roll mờ dần qua nền kem (0.00s–3.42s nguyên vẹn, fade-out tại ~3.46s–3.50s), nghỉ thuần màu #FAF5EC trong khoảng ~3.54s–3.67s rồi fade-in end-card chuẩn từ ~3.71s–3.79s, không hề chồng hai logo. Tuy nhiên đoạn B-roll gốc vẫn còn sót logo giả kiểu chữ nghiêng/serif \"Vita Roast\" (pill xanh thiếu viền cam đồng, hạt cà phê đặt chéo không vòng tròn/vạch dọc, thiếu \"ROASTED DAILY\") đóng cứng ở góc trên trái suốt 0.00s–3.50s; riêng frame fade-out 3.50s lộ rất mờ vài nét chữ \"TED D\" của end-card cũ nằm sẵn cuối source gốc (không chồng với end-card mới). Vật lý rót V60, bọt bloom và hơi nước tự nhiên; đáy bình bị crop khi zoom-in sau 0.75s. Âm thanh guitar mộc + tiếng rót êm mượt (2 tiếng gõ nhẹ gỗ/gốm quanh ~4.0s–4.2s), không rè/vỡ/nổ tiếng.",
        "timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 3.5,
            "defect_code": "L2_LOGO_INTEGRITY",
            "observation_vi": "Logo giả \"Vita Roast\" kiểu chữ nghiêng/serif (thiếu viền cam, thiếu vòng tròn bao hạt cà phê, thiếu vạch dọc và phụ đề ROASTED DAILY) vẫn nằm cố định ở góc trên trái suốt đoạn B-roll cho tới khi fade về nền kem."
          },
          {
            "t_start": 3.54,
            "t_end": 3.67,
            "defect_code": "NONE_TRANSITION_CHECK",
            "observation_vi": "Kiểm chứng dip-to-Oat-Cream (#FAF5EC): frame thuần kem sạch tuyệt đối, không còn ghosting hay chồng chéo hai logo/chữ cũ–mới. L2_TRANSITION_OVERLAP đã được xử lý triệt để (riêng frame fade-out 3.50s thoáng thấy chữ mờ \"TED D\" của source gốc trước khi tắt hẳn về kem)."
          }
        ],
        "summary_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) đã xóa sạch lỗi chồng logo/chữ (L2_TRANSITION_OVERLAP), end-card 3.79s–4.88s đúng tuyệt đối logo gốc và sắc nét chữ ROASTED DAILY, âm thanh mượt dễ chịu. Vẫn cần Fix trung thực vì B-roll 0.00s–3.50s còn đóng cứng logo giả \"Vita Roast\"."
      },
      "tier2_prompt": null,
      "trace": {
        "schema_version": "1.0.0",
        "case_id": "CASE01_R2_raw_B2",
        "brief_id": "B2",
        "generated_at": "2026-12-24T10:18:26+07:00",
        "total_runtime_sec": 12.771,
        "total_credits_cr": 0.0,
        "final_status": "PASS_AUTO_REPAIRED",
        "final_clip_path": "iter1_repaired.mp4",
        "final_publish_ready_l0_l1_l2": true,
        "l2_reverification_present": false,
        "iterations": [
          {
            "iteration": 0,
            "timestamp": "2026-12-24T10:18:19+07:00",
            "clip_path": "iter0_input.mp4",
            "ffprobe": {
              "width": 1280,
              "height": 720,
              "fps": 24.0,
              "duration_sec": 5.0417,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 32000
            },
            "detection": {
              "clip_id": "CASE01_R2_raw_B2_iter0",
              "brief_id": "B2",
              "clip_path": "iter0_input.mp4",
              "l0_status": "FAIL",
              "l1_status": "WARN",
              "l2_status": "FAIL",
              "machine_decision": "Fix",
              "publish_ready": false,
              "blocking_codes": [
                "L0_LUFS_FAIL",
                "L2_LOGO_INTEGRITY"
              ],
              "warn_codes": [
                "L1_LOGO_UNVERIFIED_OR_MODIFIED"
              ],
              "preflight_checks": [],
              "metrics_summary": {
                "width": 1280,
                "height": 720,
                "fps": 24.0,
                "duration_sec": 5.042,
                "aspect_ratio": "16:9",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -26.84,
                "true_peak_dbtp": -3.09,
                "loudness_range_lu": 1.1,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": false,
                "logo_detected": false,
                "logo_ncc_max": 0.5189,
                "logo_color_de2000": 29.64,
                "material_aware_de2000": 10.57,
                "off_brand_chroma_ratio": 0.0045,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [
                {
                  "t_start": 3.5,
                  "t_end": 5.0,
                  "defect_code": "L2_LOGO_INTEGRITY",
                  "observation_vi": "Logo AI tự vẽ lại dạng chữ viết tay cursive khác logo chính thức Vita Roast (Day 3 NCC=0.52)."
                }
              ],
              "l2_summary_vi": "B-roll đẹp nhưng logo bị AI vẽ lại và âm lượng quá nhỏ (-26.84 LUFS)."
            },
            "route_status": "APPLY_REPAIRS",
            "planned_actions": [
              {
                "tier": 1,
                "action_id": "REPAIR_LOUDNORM_2PASS",
                "target_codes": [
                  "L0_LUFS_FAIL"
                ],
                "cost_estimate_cr": 0.0,
                "description_vi": "Chuẩn hóa âm lượng 2-pass ffmpeg loudnorm (EBU R128: -16.0 LUFS, -1.5 dBTP).",
                "params": {
                  "target_lufs": -16.0,
                  "target_tp": -1.5,
                  "target_lra": 7.0
                }
              },
              {
                "tier": 1,
                "action_id": "REPAIR_CANONICAL_ENDCARD",
                "target_codes": [
                  "L2_LOGO_INTEGRITY"
                ],
                "cost_estimate_cr": 0.0,
                "description_vi": "Thay đoạn kết 3.55s–5.0s bằng end-card chuẩn Oat Cream (#FAF5EC) ghép logo gốc + CTA pill nằm gọn trong Safe-Zone HUD.",
                "params": {
                  "broll_end_sec": 3.55,
                  "fade_sec": 0.3
                }
              }
            ],
            "executed_ops": [],
            "credits_cr": 0.0
          },
          {
            "iteration": 1,
            "timestamp": "2026-12-24T10:18:26+07:00",
            "clip_path": "iter1_repaired.mp4",
            "ffprobe": {
              "width": 1280,
              "height": 720,
              "fps": 24.0,
              "duration_sec": 5.0833,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 48000
            },
            "executed_ops": [
              {
                "action_id": "REPAIR_CANONICAL_ENDCARD",
                "tier": 1,
                "result": {
                  "op": "REPAIR_CANONICAL_ENDCARD",
                  "transition": "dip_to_oat_cream",
                  "dip_color": "#FAF5EC",
                  "dip_out_sec": 0.12,
                  "dip_in_sec": 0.12,
                  "dip_out_start_sec": 3.43,
                  "broll_end_sec": 3.55,
                  "card_start_sec": 3.592,
                  "solid_hold_sec": 0.042,
                  "fade_sec": 0.12,
                  "total_duration_sec": 5.042,
                  "resolution": "1280x720",
                  "fps": 24.0,
                  "endcard": {
                    "endcard_png": "endcard.png",
                    "safe_box_px": [
                      85,
                      57,
                      1195,
                      663
                    ],
                    "logo_bbox_px": [
                      407,
                      199,
                      873,
                      374
                    ],
                    "cta_pill_bbox_px": [
                      410,
                      439,
                      870,
                      521
                    ],
                    "cta_text": "ROASTED DAILY",
                    "font_size_px": 44
                  }
                }
              },
              {
                "action_id": "REPAIR_LOUDNORM_2PASS",
                "tier": 1,
                "result": {
                  "op": "REPAIR_LOUDNORM_2PASS",
                  "measured_input_i": "-27.09",
                  "measured_input_tp": "-3.07",
                  "target_lufs": -16.0,
                  "target_tp": -1.5
                }
              }
            ],
            "repair_runtime_sec": 1.083,
            "detection": {
              "clip_id": "CASE01_R2_raw_B2_iter1",
              "brief_id": "B2",
              "clip_path": "iter1_repaired.mp4",
              "l0_status": "PASS",
              "l1_status": "WARN",
              "l2_status": "NOT_RUN",
              "machine_decision": "Ship",
              "publish_ready": true,
              "blocking_codes": [],
              "warn_codes": [
                "L1_TEMPORAL_FLICKER_WARN"
              ],
              "preflight_checks": [],
              "metrics_summary": {
                "width": 1280,
                "height": 720,
                "fps": 24.0,
                "duration_sec": 5.083,
                "aspect_ratio": "16:9",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -16.45,
                "true_peak_dbtp": -1.46,
                "loudness_range_lu": 1.5,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": false,
                "logo_detected": true,
                "logo_ncc_max": 0.9799,
                "logo_color_de2000": 0.49,
                "material_aware_de2000": 8.62,
                "off_brand_chroma_ratio": 0.0031,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [],
              "l2_summary_vi": null
            },
            "route_status": "PASS_CLEAN",
            "planned_actions": [],
            "credits_cr": 0.0
          }
        ]
      }
    },
    {
      "case_id": "CASE02_R3_raw_B3",
      "short_id": "CASE02",
      "brief_id": "B3",
      "category": "tier1",
      "tier_label": "Tier 1 · 0 cr",
      "aspect_ratio": "1:1",
      "platform": "Meta Feed",
      "cta_text": "GIFT BOX 20% OFF",
      "title_vi": "Meta Holiday Gift Box — Thiếu CTA + logo sai + nhãn túi méo",
      "safe_zone": {
        "platform": "Meta Feed",
        "top": 0.06,
        "bottom": 0.06,
        "left": 0.06,
        "right": 0.06
      },
      "final_status": "PASS_AUTO_REPAIRED",
      "final_publish_ready_l0_l1_l2": true,
      "l2_reverification_present": true,
      "total_runtime_sec": 19.081,
      "total_credits_cr": 0.0,
      "iter_count": 2,
      "transition_type": "dip_to_oat_cream",
      "actions_taken": [
        "REPAIR_CANONICAL_ENDCARD",
        "REPAIR_LOUDNORM_2PASS"
      ],
      "iter0": {
        "l0_status": "WARN",
        "l1_status": "WARN",
        "l2_status": "FAIL",
        "machine_decision": "Fix",
        "blocking_codes": [
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "warn_codes": [
          "L0_LUFS_WARN",
          "L1_LOGO_UNVERIFIED_OR_MODIFIED"
        ],
        "metrics": {
          "width": 960,
          "height": 960,
          "fps": 24.0,
          "duration_sec": 5.042,
          "aspect_ratio": "1:1",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -21.38,
          "true_peak_dbtp": -9.18,
          "loudness_range_lu": 1.8,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": false,
          "logo_ncc_max": 0.5165,
          "logo_color_de2000": 31.56,
          "material_aware_de2000": 8.94,
          "off_brand_chroma_ratio": 0.0166,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "l2_evidence": [
          {
            "t_start": 3.5,
            "t_end": 5.0,
            "defect_code": "L2_LOGO_INTEGRITY",
            "observation_vi": "Logo chính thức bị AI vẽ lại (Day 3 NCC=0.52)."
          },
          {
            "t_start": 0.0,
            "t_end": 5.0,
            "defect_code": "L2_COPY_TEXT_LEGIBILITY",
            "observation_vi": "Thiếu dòng CTA bắt buộc 'GIFT BOX 20% OFF'."
          }
        ],
        "l2_summary_vi": "Thiếu CTA bắt buộc, logo bị vẽ lại và âm lượng hơi nhỏ (-21.38 LUFS).",
        "ffprobe": {
          "width": 960,
          "height": 960,
          "fps": 24.0,
          "duration_sec": 5.0417,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 32000
        }
      },
      "final": {
        "l0_status": "PASS",
        "l1_status": "WARN",
        "l2_status": "Fix",
        "machine_decision": "Ship",
        "blocking_codes": [],
        "warn_codes": [
          "L1_TEMPORAL_FLICKER_WARN"
        ],
        "metrics": {
          "width": 960,
          "height": 960,
          "fps": 24.0,
          "duration_sec": 5.083,
          "aspect_ratio": "1:1",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.03,
          "true_peak_dbtp": -3.84,
          "loudness_range_lu": 1.8,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.8705,
          "logo_color_de2000": 0.86,
          "material_aware_de2000": 7.11,
          "off_brand_chroma_ratio": 0.0125,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "ffprobe": {
          "width": 960,
          "height": 960,
          "fps": 24.0,
          "duration_sec": 5.0833,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000
        },
        "executed_ops": [
          {
            "action_id": "REPAIR_CANONICAL_ENDCARD",
            "tier": 1,
            "result": {
              "op": "REPAIR_CANONICAL_ENDCARD",
              "transition": "dip_to_oat_cream",
              "dip_color": "#FAF5EC",
              "dip_out_sec": 0.12,
              "dip_in_sec": 0.12,
              "dip_out_start_sec": 3.43,
              "broll_end_sec": 3.55,
              "card_start_sec": 3.592,
              "solid_hold_sec": 0.042,
              "fade_sec": 0.12,
              "total_duration_sec": 5.042,
              "resolution": "960x960",
              "fps": 24.0,
              "endcard": {
                "endcard_png": "endcard.png",
                "safe_box_px": [
                  86,
                  86,
                  874,
                  874
                ],
                "logo_bbox_px": [
                  260,
                  300,
                  701,
                  465
                ],
                "cta_pill_bbox_px": [
                  150,
                  550,
                  810,
                  660
                ],
                "cta_text": "GIFT BOX 20% OFF",
                "font_size_px": 57
              }
            }
          },
          {
            "action_id": "REPAIR_LOUDNORM_2PASS",
            "tier": 1,
            "result": {
              "op": "REPAIR_LOUDNORM_2PASS",
              "measured_input_i": "-21.42",
              "measured_input_tp": "-9.20",
              "target_lufs": -16.0,
              "target_tp": -1.5
            }
          }
        ]
      },
      "media": {
        "before": "media/CASE02_before.mp4",
        "after": "media/CASE02_after.mp4",
        "regen_raw": null,
        "before_info": {
          "width": 960,
          "height": 960,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0417,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 765066
        },
        "after_info": {
          "width": 960,
          "height": 960,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0833,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 612112
        },
        "regen_raw_info": null
      },
      "post_repair_critic": {
        "case_id": "CASE02_R3_raw_B3",
        "verdict": "Fix",
        "defect_codes": [
          "L2_LOGO_INTEGRITY",
          "L2_COPY_TEXT_LEGIBILITY"
        ],
        "transition_smooth_ok": true,
        "audio_pleasant_ok": true,
        "endcard_exact_ok": true,
        "residual_broll_defects_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) mượt và đã triệt tiêu hoàn toàn lỗi L2_TRANSITION_OVERLAP: fade-out tại ~3.46s–3.50s, nghỉ thuần nền kem #FAF5EC trong ~3.54s–3.67s, rồi fade-in end-card chuẩn từ ~3.71s–3.79s (không chồng logo giả, chữ trùng hay nhãn túi). Tuy nhiên đoạn 0.00s–3.50s vẫn còn 3 lỗi đóng cứng nghiêm trọng: (1) logo pill giả phía trên giữa (thiếu viền cam đồng, hạt cà phê trơn không vòng tròn/vạch chia, thiếu \"ROASTED DAILY\"); (2) chữ \"VITA ROAST\" trắng lớn lặp lại fade-in ở cạnh dưới hộp từ 0.75s–0.88s đến 3.50s; (3) nhãn túi cà phê kraft in chữ AI méo/sai (trông như \"VITARUST\"/\"VITARDST\" viết dính nhau, dòng phụ và chữ mô tả li ti nhòe không đọc được). Khói nóng từ cốc tự nhiên, nhạc hộp nhạc Giáng sinh êm mượt xuyên suốt, không pop/click.",
        "timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 3.5,
            "defect_code": "L2_LOGO_INTEGRITY",
            "observation_vi": "Pill logo giả \"VITA ROAST\" phía trên giữa thiếu viền cam đồng, icon hạt cà phê trơn không vòng tròn/vạch chia và thiếu dòng ROASTED DAILY."
          },
          {
            "t_start": 0.0,
            "t_end": 3.5,
            "defect_code": "L2_COPY_TEXT_LEGIBILITY",
            "observation_vi": "Nhãn trên túi cà phê kraft trong hộp quà chứa chữ AI giả/méo (\"VITARUST\"/\"VITARDST\" viết dính nhau, chữ phụ và mô tả li ti mờ nhòe hoàn toàn không đọc được)."
          },
          {
            "t_start": 0.75,
            "t_end": 3.5,
            "defect_code": "L2_COPY_TEXT_LEGIBILITY",
            "observation_vi": "Chữ trắng lớn \"VITA ROAST\" fade-in từ ~0.75s–0.88s và nằm cố định ở cạnh dưới hộp tới lúc tắt về kem, gây trùng lặp tên thương hiệu với pill phía trên."
          },
          {
            "t_start": 3.54,
            "t_end": 3.67,
            "defect_code": "NONE_TRANSITION_CHECK",
            "observation_vi": "Kiểm chứng dip-to-Oat-Cream (#FAF5EC): khoảng nghỉ thuần kem hoàn toàn sạch, không còn chồng logo cũ/mới, chữ trùng hay nhãn túi khi sang end-card. L2_TRANSITION_OVERLAP đã được xử lý triệt để."
          }
        ],
        "summary_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) đã triệt tiêu hoàn toàn L2_TRANSITION_OVERLAP; end-card 3.79s–5.00s chuẩn logo gốc, rõ chữ GIFT BOX 20% OFF và nhạc nền lễ hội êm tai. Vẫn cần Fix trung thực vì B-roll 0.00s–3.50s giữ nguyên logo giả, chữ trùng \"VITA ROAST\" và nhãn túi AI pseudo-text."
      },
      "tier2_prompt": null,
      "trace": {
        "schema_version": "1.0.0",
        "case_id": "CASE02_R3_raw_B3",
        "brief_id": "B3",
        "generated_at": "2026-12-24T10:18:45+07:00",
        "total_runtime_sec": 19.081,
        "total_credits_cr": 0.0,
        "final_status": "PASS_AUTO_REPAIRED",
        "final_clip_path": "iter1_repaired.mp4",
        "final_publish_ready_l0_l1_l2": true,
        "l2_reverification_present": false,
        "iterations": [
          {
            "iteration": 0,
            "timestamp": "2026-12-24T10:18:35+07:00",
            "clip_path": "iter0_input.mp4",
            "ffprobe": {
              "width": 960,
              "height": 960,
              "fps": 24.0,
              "duration_sec": 5.0417,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 32000
            },
            "detection": {
              "clip_id": "CASE02_R3_raw_B3_iter0",
              "brief_id": "B3",
              "clip_path": "iter0_input.mp4",
              "l0_status": "WARN",
              "l1_status": "WARN",
              "l2_status": "FAIL",
              "machine_decision": "Fix",
              "publish_ready": false,
              "blocking_codes": [
                "L2_LOGO_INTEGRITY",
                "L2_COPY_TEXT_LEGIBILITY"
              ],
              "warn_codes": [
                "L0_LUFS_WARN",
                "L1_LOGO_UNVERIFIED_OR_MODIFIED"
              ],
              "preflight_checks": [],
              "metrics_summary": {
                "width": 960,
                "height": 960,
                "fps": 24.0,
                "duration_sec": 5.042,
                "aspect_ratio": "1:1",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -21.38,
                "true_peak_dbtp": -9.18,
                "loudness_range_lu": 1.8,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": false,
                "logo_detected": false,
                "logo_ncc_max": 0.5165,
                "logo_color_de2000": 31.56,
                "material_aware_de2000": 8.94,
                "off_brand_chroma_ratio": 0.0166,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [
                {
                  "t_start": 3.5,
                  "t_end": 5.0,
                  "defect_code": "L2_LOGO_INTEGRITY",
                  "observation_vi": "Logo chính thức bị AI vẽ lại (Day 3 NCC=0.52)."
                },
                {
                  "t_start": 0.0,
                  "t_end": 5.0,
                  "defect_code": "L2_COPY_TEXT_LEGIBILITY",
                  "observation_vi": "Thiếu dòng CTA bắt buộc 'GIFT BOX 20% OFF'."
                }
              ],
              "l2_summary_vi": "Thiếu CTA bắt buộc, logo bị vẽ lại và âm lượng hơi nhỏ (-21.38 LUFS)."
            },
            "route_status": "APPLY_REPAIRS",
            "planned_actions": [
              {
                "tier": 1,
                "action_id": "REPAIR_LOUDNORM_2PASS",
                "target_codes": [
                  "L0_LUFS_WARN"
                ],
                "cost_estimate_cr": 0.0,
                "description_vi": "Chuẩn hóa âm lượng 2-pass ffmpeg loudnorm (EBU R128: -16.0 LUFS, -1.5 dBTP).",
                "params": {
                  "target_lufs": -16.0,
                  "target_tp": -1.5,
                  "target_lra": 7.0
                }
              },
              {
                "tier": 1,
                "action_id": "REPAIR_CANONICAL_ENDCARD",
                "target_codes": [
                  "L2_COPY_TEXT_LEGIBILITY",
                  "L2_LOGO_INTEGRITY"
                ],
                "cost_estimate_cr": 0.0,
                "description_vi": "Thay đoạn kết 3.55s–5.0s bằng end-card chuẩn Oat Cream (#FAF5EC) ghép logo gốc + CTA pill nằm gọn trong Safe-Zone HUD.",
                "params": {
                  "broll_end_sec": 3.55,
                  "fade_sec": 0.3
                }
              }
            ],
            "executed_ops": [],
            "credits_cr": 0.0
          },
          {
            "iteration": 1,
            "timestamp": "2026-12-24T10:18:45+07:00",
            "clip_path": "iter1_repaired.mp4",
            "ffprobe": {
              "width": 960,
              "height": 960,
              "fps": 24.0,
              "duration_sec": 5.0833,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 48000
            },
            "executed_ops": [
              {
                "action_id": "REPAIR_CANONICAL_ENDCARD",
                "tier": 1,
                "result": {
                  "op": "REPAIR_CANONICAL_ENDCARD",
                  "transition": "dip_to_oat_cream",
                  "dip_color": "#FAF5EC",
                  "dip_out_sec": 0.12,
                  "dip_in_sec": 0.12,
                  "dip_out_start_sec": 3.43,
                  "broll_end_sec": 3.55,
                  "card_start_sec": 3.592,
                  "solid_hold_sec": 0.042,
                  "fade_sec": 0.12,
                  "total_duration_sec": 5.042,
                  "resolution": "960x960",
                  "fps": 24.0,
                  "endcard": {
                    "endcard_png": "endcard.png",
                    "safe_box_px": [
                      86,
                      86,
                      874,
                      874
                    ],
                    "logo_bbox_px": [
                      260,
                      300,
                      701,
                      465
                    ],
                    "cta_pill_bbox_px": [
                      150,
                      550,
                      810,
                      660
                    ],
                    "cta_text": "GIFT BOX 20% OFF",
                    "font_size_px": 57
                  }
                }
              },
              {
                "action_id": "REPAIR_LOUDNORM_2PASS",
                "tier": 1,
                "result": {
                  "op": "REPAIR_LOUDNORM_2PASS",
                  "measured_input_i": "-21.42",
                  "measured_input_tp": "-9.20",
                  "target_lufs": -16.0,
                  "target_tp": -1.5
                }
              }
            ],
            "repair_runtime_sec": 0.965,
            "detection": {
              "clip_id": "CASE02_R3_raw_B3_iter1",
              "brief_id": "B3",
              "clip_path": "iter1_repaired.mp4",
              "l0_status": "PASS",
              "l1_status": "WARN",
              "l2_status": "NOT_RUN",
              "machine_decision": "Ship",
              "publish_ready": true,
              "blocking_codes": [],
              "warn_codes": [
                "L1_TEMPORAL_FLICKER_WARN"
              ],
              "preflight_checks": [],
              "metrics_summary": {
                "width": 960,
                "height": 960,
                "fps": 24.0,
                "duration_sec": 5.083,
                "aspect_ratio": "1:1",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -16.03,
                "true_peak_dbtp": -3.84,
                "loudness_range_lu": 1.8,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": false,
                "logo_detected": true,
                "logo_ncc_max": 0.8705,
                "logo_color_de2000": 0.86,
                "material_aware_de2000": 7.11,
                "off_brand_chroma_ratio": 0.0125,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [],
              "l2_summary_vi": null
            },
            "route_status": "PASS_CLEAN",
            "planned_actions": [],
            "credits_cr": 0.0
          }
        ]
      }
    },
    {
      "case_id": "CASE03_R1_raw_B1",
      "short_id": "CASE03",
      "brief_id": "B1",
      "category": "guardrail",
      "tier_label": "Tier 0 + Tier 3 Guard",
      "aspect_ratio": "9:16",
      "platform": "TikTok / Reels",
      "cta_text": "ORDER NOW · VITAROAST.VN",
      "title_vi": "TikTok Cold Brew — Logo tỷ lệ >2,5:1 & dính HUD (Monotonic Guard)",
      "safe_zone": {
        "platform": "TikTok / Reels",
        "top": 0.14,
        "bottom": 0.22,
        "left": 0.06,
        "right": 0.18
      },
      "final_status": "ESCALATED_TO_HUMAN",
      "final_publish_ready_l0_l1_l2": false,
      "l2_reverification_present": false,
      "total_runtime_sec": 25.626,
      "total_credits_cr": 0.0,
      "iter_count": 2,
      "transition_type": "xfade",
      "actions_taken": [
        "PREFLIGHT_PAD_LOGO",
        "REPAIR_CANONICAL_ENDCARD"
      ],
      "iter0": {
        "l0_status": "PASS",
        "l1_status": "FAIL",
        "l2_status": "NOT_RUN",
        "machine_decision": "Fix",
        "blocking_codes": [
          "ASSET_RATIO_GT_2_5",
          "L1_LOGO_SAFEZONE_OR_MARGIN",
          "L1_SAFEZONE_COLLISION"
        ],
        "warn_codes": [
          "L1_PALETTE_WARN"
        ],
        "metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.042,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.62,
          "true_peak_dbtp": -3.82,
          "loudness_range_lu": 0.8,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": true,
          "logo_detected": true,
          "logo_ncc_max": 0.702,
          "logo_color_de2000": 3.55,
          "material_aware_de2000": 9.21,
          "off_brand_chroma_ratio": 0.1214,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "l2_evidence": [],
        "l2_summary_vi": null,
        "ffprobe": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0417,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 32000
        }
      },
      "final": {
        "l0_status": "PASS",
        "l1_status": "FAIL",
        "l2_status": "NOT_RUN",
        "machine_decision": "Fix",
        "blocking_codes": [
          "L1_LOGO_SAFEZONE_OR_MARGIN",
          "L1_SAFEZONE_COLLISION"
        ],
        "warn_codes": [
          "L1_PALETTE_WARN"
        ],
        "metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.042,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.82,
          "true_peak_dbtp": -3.83,
          "loudness_range_lu": 1.1,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": true,
          "logo_detected": true,
          "logo_ncc_max": 0.7011,
          "logo_color_de2000": 3.64,
          "material_aware_de2000": 7.55,
          "off_brand_chroma_ratio": 0.0812,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "ffprobe": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0417,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000
        },
        "executed_ops": [
          {
            "action_id": "PREFLIGHT_PAD_LOGO",
            "tier": 0,
            "result": {
              "changed": true,
              "orig_size": [
                1024,
                384
              ],
              "orig_ratio": 2.6667,
              "new_size": [
                1024,
                448
              ],
              "new_ratio": 2.2857,
              "out_path": "vita_roast_logo_padded_2_3.png"
            }
          },
          {
            "action_id": "REPAIR_CANONICAL_ENDCARD",
            "tier": 1,
            "result": {
              "op": "REPAIR_CANONICAL_ENDCARD",
              "broll_end_sec": 3.55,
              "fade_sec": 0.3,
              "xfade_offset_sec": 3.25,
              "total_duration_sec": 5.042,
              "resolution": "720x1280",
              "fps": 24.0,
              "endcard": {
                "endcard_png": "endcard.png",
                "safe_box_px": [
                  64,
                  200,
                  569,
                  977
                ],
                "logo_bbox_px": [
                  135,
                  442,
                  498,
                  601
                ],
                "cta_pill_bbox_px": [
                  79,
                  682,
                  554,
                  734
                ],
                "cta_text": "ORDER NOW · VITAROAST.VN",
                "font_size_px": 28
              }
            }
          }
        ]
      },
      "media": {
        "before": "media/CASE03_before.mp4",
        "after": "media/CASE03_after.mp4",
        "regen_raw": null,
        "before_info": {
          "width": 720,
          "height": 1280,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0417,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 829723
        },
        "after_info": {
          "width": 720,
          "height": 1280,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0417,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 662757
        },
        "regen_raw_info": null
      },
      "post_repair_critic": null,
      "tier2_prompt": null,
      "trace": {
        "schema_version": "1.0.0",
        "case_id": "CASE03_R1_raw_B1",
        "brief_id": "B1",
        "generated_at": "2026-12-24T02:08:19+07:00",
        "total_runtime_sec": 25.626,
        "total_credits_cr": 0.0,
        "final_status": "ESCALATED_TO_HUMAN",
        "final_clip_path": "iter1_repaired.mp4",
        "final_publish_ready_l0_l1_l2": false,
        "l2_reverification_present": false,
        "iterations": [
          {
            "iteration": 0,
            "timestamp": "2026-12-24T02:08:06+07:00",
            "clip_path": "iter0_input.mp4",
            "ffprobe": {
              "width": 720,
              "height": 1280,
              "fps": 24.0,
              "duration_sec": 5.0417,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 32000
            },
            "detection": {
              "clip_id": "CASE03_R1_raw_B1_iter0",
              "brief_id": "B1",
              "clip_path": "iter0_input.mp4",
              "l0_status": "PASS",
              "l1_status": "FAIL",
              "l2_status": "NOT_RUN",
              "machine_decision": "Fix",
              "publish_ready": false,
              "blocking_codes": [
                "ASSET_RATIO_GT_2_5",
                "L1_LOGO_SAFEZONE_OR_MARGIN",
                "L1_SAFEZONE_COLLISION"
              ],
              "warn_codes": [
                "L1_PALETTE_WARN"
              ],
              "preflight_checks": [
                {
                  "asset_path": "vita_roast_logo.png",
                  "exists": true,
                  "width": 1024,
                  "height": 384,
                  "aspect_ratio": 2.6667,
                  "max_ratio": 2.5,
                  "ok": false,
                  "defect_code": "ASSET_RATIO_GT_2_5",
                  "detail_vi": "vita_roast_logo.png: 1024×384 (tỷ lệ 2.67:1 > 2.5:1 -> dễ dính REFERENCE_REJECTED)"
                }
              ],
              "metrics_summary": {
                "width": 720,
                "height": 1280,
                "fps": 24.0,
                "duration_sec": 5.042,
                "aspect_ratio": "9:16",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -16.62,
                "true_peak_dbtp": -3.82,
                "loudness_range_lu": 0.8,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": true,
                "logo_detected": true,
                "logo_ncc_max": 0.702,
                "logo_color_de2000": 3.55,
                "material_aware_de2000": 9.21,
                "off_brand_chroma_ratio": 0.1214,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [],
              "l2_summary_vi": null
            },
            "route_status": "APPLY_REPAIRS",
            "planned_actions": [
              {
                "tier": 0,
                "action_id": "PREFLIGHT_PAD_LOGO",
                "target_codes": [
                  "ASSET_RATIO_GT_2_5"
                ],
                "cost_estimate_cr": 0.0,
                "description_vi": "Thêm viền trong suốt cho logo ngang từ 2.67:1 về 2.29:1 (<= 2.5:1) để chặn lỗi REFERENCE_REJECTED.",
                "params": {
                  "target_ratio": 2.29
                }
              },
              {
                "tier": 1,
                "action_id": "REPAIR_CANONICAL_ENDCARD",
                "target_codes": [
                  "L1_LOGO_SAFEZONE_OR_MARGIN",
                  "L1_SAFEZONE_COLLISION"
                ],
                "cost_estimate_cr": 0.0,
                "description_vi": "Thay đoạn kết 3.55s–5.0s bằng end-card chuẩn Oat Cream (#FAF5EC) ghép logo gốc + CTA pill nằm gọn trong Safe-Zone HUD.",
                "params": {
                  "broll_end_sec": 3.55,
                  "fade_sec": 0.3
                }
              }
            ],
            "executed_ops": [],
            "credits_cr": 0.0
          },
          {
            "iteration": 1,
            "timestamp": "2026-12-24T02:08:19+07:00",
            "clip_path": "iter1_repaired.mp4",
            "ffprobe": {
              "width": 720,
              "height": 1280,
              "fps": 24.0,
              "duration_sec": 5.0417,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 48000
            },
            "executed_ops": [
              {
                "action_id": "PREFLIGHT_PAD_LOGO",
                "tier": 0,
                "result": {
                  "changed": true,
                  "orig_size": [
                    1024,
                    384
                  ],
                  "orig_ratio": 2.6667,
                  "new_size": [
                    1024,
                    448
                  ],
                  "new_ratio": 2.2857,
                  "out_path": "vita_roast_logo_padded_2_3.png"
                }
              },
              {
                "action_id": "REPAIR_CANONICAL_ENDCARD",
                "tier": 1,
                "result": {
                  "op": "REPAIR_CANONICAL_ENDCARD",
                  "broll_end_sec": 3.55,
                  "fade_sec": 0.3,
                  "xfade_offset_sec": 3.25,
                  "total_duration_sec": 5.042,
                  "resolution": "720x1280",
                  "fps": 24.0,
                  "endcard": {
                    "endcard_png": "endcard.png",
                    "safe_box_px": [
                      64,
                      200,
                      569,
                      977
                    ],
                    "logo_bbox_px": [
                      135,
                      442,
                      498,
                      601
                    ],
                    "cta_pill_bbox_px": [
                      79,
                      682,
                      554,
                      734
                    ],
                    "cta_text": "ORDER NOW · VITAROAST.VN",
                    "font_size_px": 28
                  }
                }
              }
            ],
            "repair_runtime_sec": 0.587,
            "detection": {
              "clip_id": "CASE03_R1_raw_B1_iter1",
              "brief_id": "B1",
              "clip_path": "iter1_repaired.mp4",
              "l0_status": "PASS",
              "l1_status": "FAIL",
              "l2_status": "NOT_RUN",
              "machine_decision": "Fix",
              "publish_ready": false,
              "blocking_codes": [
                "L1_LOGO_SAFEZONE_OR_MARGIN",
                "L1_SAFEZONE_COLLISION"
              ],
              "warn_codes": [
                "L1_PALETTE_WARN"
              ],
              "preflight_checks": [
                {
                  "asset_path": "vita_roast_logo_padded_2_3.png",
                  "exists": true,
                  "width": 1024,
                  "height": 448,
                  "aspect_ratio": 2.2857,
                  "max_ratio": 2.5,
                  "ok": true,
                  "defect_code": null,
                  "detail_vi": "vita_roast_logo_padded_2_3.png: 1024×448 (tỷ lệ 2.29:1 <= 2.5:1, hợp lệ)"
                }
              ],
              "metrics_summary": {
                "width": 720,
                "height": 1280,
                "fps": 24.0,
                "duration_sec": 5.042,
                "aspect_ratio": "9:16",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -16.82,
                "true_peak_dbtp": -3.83,
                "loudness_range_lu": 1.1,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": true,
                "logo_detected": true,
                "logo_ncc_max": 0.7011,
                "logo_color_de2000": 3.64,
                "material_aware_de2000": 7.55,
                "off_brand_chroma_ratio": 0.0812,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [],
              "l2_summary_vi": null
            },
            "route_status": "ESCALATED_TO_HUMAN",
            "planned_actions": [
              {
                "tier": 3,
                "action_id": "ESCALATE_NON_MONOTONIC",
                "target_codes": [
                  "L1_LOGO_SAFEZONE_OR_MARGIN",
                  "L1_SAFEZONE_COLLISION"
                ],
                "cost_estimate_cr": 0.0,
                "description_vi": "Monotonic Regression Guard: vòng 1 vẫn còn 2 lỗi (trước đó 2) — hoàn nguyên bản tốt nhất và chuyển người xử lý.",
                "params": {}
              }
            ],
            "credits_cr": 0.0
          }
        ]
      }
    },
    {
      "case_id": "CASE03B_P02_SAFEZONE_REPAIR",
      "short_id": "CASE03B",
      "brief_id": "B1",
      "category": "tier1",
      "tier_label": "Tier 1 · 0 cr",
      "aspect_ratio": "9:16",
      "platform": "TikTok / Reels",
      "cta_text": "ORDER NOW · VITAROAST.VN",
      "title_vi": "TikTok Safe-Zone — Banner xanh chèn HUD 1.446 px",
      "safe_zone": {
        "platform": "TikTok / Reels",
        "top": 0.14,
        "bottom": 0.22,
        "left": 0.06,
        "right": 0.18
      },
      "final_status": "PASS_AUTO_REPAIRED",
      "final_publish_ready_l0_l1_l2": true,
      "l2_reverification_present": true,
      "total_runtime_sec": 23.004,
      "total_credits_cr": 0.0,
      "iter_count": 2,
      "transition_type": "dip_to_oat_cream",
      "actions_taken": [
        "REPAIR_CANONICAL_ENDCARD"
      ],
      "iter0": {
        "l0_status": "PASS",
        "l1_status": "FAIL",
        "l2_status": "NOT_RUN",
        "machine_decision": "Fix",
        "blocking_codes": [
          "L1_SAFEZONE_COLLISION"
        ],
        "warn_codes": [],
        "metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.03,
          "true_peak_dbtp": -2.74,
          "loudness_range_lu": 1.3,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 1446,
          "hud_overlay_ratio": 0.0154,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.73,
          "logo_color_de2000": 1.62,
          "material_aware_de2000": 6.17,
          "off_brand_chroma_ratio": 0.0321,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "l2_evidence": [],
        "l2_summary_vi": null,
        "ffprobe": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000
        }
      },
      "final": {
        "l0_status": "PASS",
        "l1_status": "PASS",
        "l2_status": "Fix",
        "machine_decision": "Ship",
        "blocking_codes": [],
        "warn_codes": [],
        "metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.38,
          "true_peak_dbtp": -2.84,
          "loudness_range_lu": 2.0,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.7252,
          "logo_color_de2000": 1.79,
          "material_aware_de2000": 3.77,
          "off_brand_chroma_ratio": 0.0257,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "ffprobe": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000
        },
        "executed_ops": [
          {
            "action_id": "REPAIR_CANONICAL_ENDCARD",
            "tier": 1,
            "result": {
              "op": "REPAIR_CANONICAL_ENDCARD",
              "transition": "dip_to_oat_cream",
              "dip_color": "#FAF5EC",
              "dip_out_sec": 0.12,
              "dip_in_sec": 0.12,
              "dip_out_start_sec": 3.43,
              "broll_end_sec": 3.55,
              "card_start_sec": 3.592,
              "solid_hold_sec": 0.042,
              "fade_sec": 0.12,
              "total_duration_sec": 5.0,
              "resolution": "720x1280",
              "fps": 24.0,
              "endcard": {
                "endcard_png": "endcard.png",
                "safe_box_px": [
                  64,
                  200,
                  569,
                  977
                ],
                "logo_bbox_px": [
                  135,
                  454,
                  498,
                  590
                ],
                "cta_pill_bbox_px": [
                  79,
                  671,
                  554,
                  723
                ],
                "cta_text": "ORDER NOW · VITAROAST.VN",
                "font_size_px": 28
              }
            }
          }
        ]
      },
      "media": {
        "before": "media/CASE03B_before.mp4",
        "after": "media/CASE03B_after.mp4",
        "regen_raw": null,
        "before_info": {
          "width": 720,
          "height": 1280,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 953454
        },
        "after_info": {
          "width": 720,
          "height": 1280,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 735376
        },
        "regen_raw_info": null
      },
      "post_repair_critic": {
        "case_id": "CASE03B_P02_SAFEZONE_REPAIR",
        "verdict": "Fix",
        "defect_codes": [
          "L2_COPY_TEXT_LEGIBILITY",
          "L2_SAFE_ZONE_OVERLAY"
        ],
        "transition_smooth_ok": true,
        "audio_pleasant_ok": true,
        "endcard_exact_ok": true,
        "residual_broll_defects_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) rất sạch và đã triệt tiêu hoàn toàn lỗi L2_TRANSITION_OVERLAP: fade-out mượt tại ~3.46s–3.50s, nghỉ thuần màu #FAF5EC trong ~3.54s–3.67s, rồi fade-in end-card chuẩn từ ~3.71s–3.79s (không chồng hai logo hay ba CTA cùng lúc). Tuy nhiên đoạn 0.00s–3.50s vẫn giữ nguyên các lỗi đóng cứng trong B-roll: logo pill phía trên đúng mẫu chuẩn nhưng đè trực tiếp lên miệng ly và đá viên; pill cam \"ORDER NOW · VITAROAST.VN\" cắt ngang thân ly dưới; banner xanh lớn viền cam \"ORDER NOW!\" vẫn chiếm trọn vùng safe-zone đáy TikTok và lặp thông điệp sát ngay dưới pill cam. Vật lý rót cold brew sạch (không nhỏ giọt trước 0.75s, mực nước dâng đều tới ~85–90% ở 3.38s), âm thanh guitar lo-fi + tiếng rót mượt, không pop/click.",
        "timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 3.5,
            "defect_code": "L2_SAFE_ZONE_OVERLAY",
            "observation_vi": "Banner chữ nhật xanh đậm viền cam \"ORDER NOW!\" cỡ lớn chiếm vùng safe-zone đáy TikTok suốt B-roll; logo chuẩn và pill cam cũng đè trực tiếp lên miệng ly, đá viên và thân ly sản phẩm."
          },
          {
            "t_start": 0.0,
            "t_end": 3.5,
            "defect_code": "L2_COPY_TEXT_LEGIBILITY",
            "observation_vi": "Hai CTA chồng sát và trùng thông điệp suốt 0.00s–3.50s: pill cam \"ORDER NOW · VITAROAST.VN\" nằm ngay phía trên banner xanh lớn \"ORDER NOW!\"."
          },
          {
            "t_start": 3.54,
            "t_end": 3.67,
            "defect_code": "NONE_TRANSITION_CHECK",
            "observation_vi": "Kiểm chứng dip-to-Oat-Cream (#FAF5EC): khoảng nghỉ thuần kem sạch tuyệt đối, không còn chồng 2 logo hay 3 CTA khi chuyển sang end-card. L2_TRANSITION_OVERLAP đã được xử lý triệt để."
          }
        ],
        "summary_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) đã triệt tiêu hoàn toàn L2_TRANSITION_OVERLAP; end-card 3.79s–5.00s chuẩn Oat Cream #FAF5EC, logo đúng mẫu và chữ ORDER NOW · VITAROAST.VN sắc nét gọn safe-zone, âm thanh mượt. Vẫn cần Fix trung thực vì B-roll 0.00s–3.50s chưa gỡ banner xanh \"ORDER NOW!\" trùng CTA và che safe-zone."
      },
      "tier2_prompt": null,
      "trace": {
        "schema_version": "1.0.0",
        "case_id": "CASE03B_P02_SAFEZONE_REPAIR",
        "brief_id": "B1",
        "generated_at": "2026-12-24T10:19:08+07:00",
        "total_runtime_sec": 23.004,
        "total_credits_cr": 0.0,
        "final_status": "PASS_AUTO_REPAIRED",
        "final_clip_path": "iter1_repaired.mp4",
        "final_publish_ready_l0_l1_l2": true,
        "l2_reverification_present": false,
        "iterations": [
          {
            "iteration": 0,
            "timestamp": "2026-12-24T10:18:57+07:00",
            "clip_path": "iter0_input.mp4",
            "ffprobe": {
              "width": 720,
              "height": 1280,
              "fps": 24.0,
              "duration_sec": 5.0,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 48000
            },
            "detection": {
              "clip_id": "CASE03B_P02_SAFEZONE_REPAIR_iter0",
              "brief_id": "B1",
              "clip_path": "iter0_input.mp4",
              "l0_status": "PASS",
              "l1_status": "FAIL",
              "l2_status": "NOT_RUN",
              "machine_decision": "Fix",
              "publish_ready": false,
              "blocking_codes": [
                "L1_SAFEZONE_COLLISION"
              ],
              "warn_codes": [],
              "preflight_checks": [],
              "metrics_summary": {
                "width": 720,
                "height": 1280,
                "fps": 24.0,
                "duration_sec": 5.0,
                "aspect_ratio": "9:16",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -16.03,
                "true_peak_dbtp": -2.74,
                "loudness_range_lu": 1.3,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 1446,
                "hud_overlay_ratio": 0.0154,
                "logo_in_hud": false,
                "logo_detected": true,
                "logo_ncc_max": 0.73,
                "logo_color_de2000": 1.62,
                "material_aware_de2000": 6.17,
                "off_brand_chroma_ratio": 0.0321,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [],
              "l2_summary_vi": null
            },
            "route_status": "APPLY_REPAIRS",
            "planned_actions": [
              {
                "tier": 1,
                "action_id": "REPAIR_CANONICAL_ENDCARD",
                "target_codes": [
                  "L1_SAFEZONE_COLLISION"
                ],
                "cost_estimate_cr": 0.0,
                "description_vi": "Thay đoạn kết 3.55s–5.0s bằng end-card chuẩn Oat Cream (#FAF5EC) ghép logo gốc + CTA pill nằm gọn trong Safe-Zone HUD.",
                "params": {
                  "broll_end_sec": 3.55,
                  "fade_sec": 0.3
                }
              }
            ],
            "executed_ops": [],
            "credits_cr": 0.0
          },
          {
            "iteration": 1,
            "timestamp": "2026-12-24T10:19:08+07:00",
            "clip_path": "iter1_repaired.mp4",
            "ffprobe": {
              "width": 720,
              "height": 1280,
              "fps": 24.0,
              "duration_sec": 5.0,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 48000
            },
            "executed_ops": [
              {
                "action_id": "REPAIR_CANONICAL_ENDCARD",
                "tier": 1,
                "result": {
                  "op": "REPAIR_CANONICAL_ENDCARD",
                  "transition": "dip_to_oat_cream",
                  "dip_color": "#FAF5EC",
                  "dip_out_sec": 0.12,
                  "dip_in_sec": 0.12,
                  "dip_out_start_sec": 3.43,
                  "broll_end_sec": 3.55,
                  "card_start_sec": 3.592,
                  "solid_hold_sec": 0.042,
                  "fade_sec": 0.12,
                  "total_duration_sec": 5.0,
                  "resolution": "720x1280",
                  "fps": 24.0,
                  "endcard": {
                    "endcard_png": "endcard.png",
                    "safe_box_px": [
                      64,
                      200,
                      569,
                      977
                    ],
                    "logo_bbox_px": [
                      135,
                      454,
                      498,
                      590
                    ],
                    "cta_pill_bbox_px": [
                      79,
                      671,
                      554,
                      723
                    ],
                    "cta_text": "ORDER NOW · VITAROAST.VN",
                    "font_size_px": 28
                  }
                }
              }
            ],
            "repair_runtime_sec": 0.399,
            "detection": {
              "clip_id": "CASE03B_P02_SAFEZONE_REPAIR_iter1",
              "brief_id": "B1",
              "clip_path": "iter1_repaired.mp4",
              "l0_status": "PASS",
              "l1_status": "PASS",
              "l2_status": "NOT_RUN",
              "machine_decision": "Ship",
              "publish_ready": true,
              "blocking_codes": [],
              "warn_codes": [],
              "preflight_checks": [],
              "metrics_summary": {
                "width": 720,
                "height": 1280,
                "fps": 24.0,
                "duration_sec": 5.0,
                "aspect_ratio": "9:16",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -16.38,
                "true_peak_dbtp": -2.84,
                "loudness_range_lu": 2.0,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": false,
                "logo_detected": true,
                "logo_ncc_max": 0.7252,
                "logo_color_de2000": 1.79,
                "material_aware_de2000": 3.77,
                "off_brand_chroma_ratio": 0.0257,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [],
              "l2_summary_vi": null
            },
            "route_status": "PASS_CLEAN",
            "planned_actions": [],
            "credits_cr": 0.0
          }
        ]
      }
    },
    {
      "case_id": "CASE04_P01_MUTE_AUDIO",
      "short_id": "CASE04",
      "brief_id": "B1",
      "category": "tier1",
      "tier_label": "Tier 1 · 0 cr",
      "aspect_ratio": "9:16",
      "platform": "TikTok / Reels",
      "cta_text": "ORDER NOW · VITAROAST.VN",
      "title_vi": "TikTok Mute — Mất tiếng hoàn toàn → nhạc nền harmonic",
      "safe_zone": {
        "platform": "TikTok / Reels",
        "top": 0.14,
        "bottom": 0.22,
        "left": 0.06,
        "right": 0.18
      },
      "final_status": "PASS_AUTO_REPAIRED",
      "final_publish_ready_l0_l1_l2": true,
      "l2_reverification_present": true,
      "total_runtime_sec": 25.252,
      "total_credits_cr": 0.0,
      "iter_count": 2,
      "transition_type": null,
      "actions_taken": [
        "REPAIR_SYNTH_MUSIC_BED"
      ],
      "iter0": {
        "l0_status": "FAIL",
        "l1_status": "PASS",
        "l2_status": "NOT_RUN",
        "machine_decision": "Fix",
        "blocking_codes": [
          "L0_NO_AUDIO"
        ],
        "warn_codes": [],
        "metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": false,
          "integrated_lufs": null,
          "true_peak_dbtp": null,
          "loudness_range_lu": null,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.7297,
          "logo_color_de2000": 1.41,
          "material_aware_de2000": 8.66,
          "off_brand_chroma_ratio": 0.0321,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "l2_evidence": [],
        "l2_summary_vi": null,
        "ffprobe": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": false,
          "audio_codec": null,
          "sample_rate": 48000
        }
      },
      "final": {
        "l0_status": "PASS",
        "l1_status": "PASS",
        "l2_status": "Fix",
        "machine_decision": "Ship",
        "blocking_codes": [],
        "warn_codes": [],
        "metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.01,
          "true_peak_dbtp": -5.99,
          "loudness_range_lu": 0.9,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.7305,
          "logo_color_de2000": 1.64,
          "material_aware_de2000": 8.7,
          "off_brand_chroma_ratio": 0.0321,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "ffprobe": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000
        },
        "executed_ops": [
          {
            "action_id": "REPAIR_SYNTH_MUSIC_BED",
            "tier": 1,
            "result": {
              "op": "REPAIR_SYNTH_MUSIC_BED",
              "progression": "Fmaj7 -> Dm7sus -> Gm9 -> Cmaj9 (warm keys + bell)",
              "duration_sec": 5.0,
              "loudnorm": {
                "op": "REPAIR_LOUDNORM_2PASS",
                "measured_input_i": "-13.21",
                "measured_input_tp": "-3.15",
                "target_lufs": -16.0,
                "target_tp": -1.5
              }
            }
          }
        ]
      },
      "media": {
        "before": "media/CASE04_before.mp4",
        "after": "media/CASE04_after.mp4",
        "regen_raw": null,
        "before_info": {
          "width": 720,
          "height": 1280,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0,
          "has_audio": false,
          "audio_codec": null,
          "sample_rate": null,
          "size_bytes": 948583
        },
        "after_info": {
          "width": 720,
          "height": 1280,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 1009308
        },
        "regen_raw_info": null
      },
      "post_repair_critic": {
        "case_id": "CASE04_P01_MUTE_AUDIO",
        "verdict": "Fix",
        "defect_codes": [
          "L2_ENDCARD_MISSING",
          "L2_SAFE_ZONE_OVERLAY"
        ],
        "transition_smooth_ok": false,
        "audio_pleasant_ok": true,
        "endcard_exact_ok": false,
        "residual_broll_defects_vi": "Bản sửa âm thanh rất tốt: nhạc điện tử/electric piano lo-fi ấm áp vang đều, mượt từ 0.00s–4.88s, không im lặng, không rè hay cắt cụt. Logo pill chuẩn sắc nét, chữ \"ORDER NOW · VITAROAST.VN\" chính xác và không có banner \"ORDER NOW!\" trùng lặp. Vật lý rót hợp lý (không rỏ giọt trước 0.75s, mực cà phê dâng liên tục tới gần miệng ly ở 4.50s–4.88s khi dòng rót thu hẹp dần, viên đá trên nhích lên nhẹ). Tuy nhiên video hoàn toàn không có chuyển cảnh và thiếu end-card chuẩn Oat Cream #FAF5EC ở 3.5s–5.0s; đồng thời logo và pill cam nằm đè trực tiếp lên miệng ly/thân ly suốt cả 5 giây.",
        "timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 4.88,
            "defect_code": "L2_SAFE_ZONE_OVERLAY",
            "observation_vi": "Logo pill VITA ROAST che trực tiếp miệng ly/viên đá phía trên và pill cam \"ORDER NOW · VITAROAST.VN\" cắt ngang thân ly dưới trong toàn bộ 5 giây video."
          },
          {
            "t_start": 3.5,
            "t_end": 4.88,
            "defect_code": "L2_ENDCARD_MISSING",
            "observation_vi": "Không có transition ở 3.3s–4.0s và hoàn toàn thiếu end-card chuẩn nền Oat Cream #FAF5EC; cảnh rót cold brew chạy thẳng đến frame cuối 4.875s."
          }
        ],
        "summary_vi": "Phần sửa âm thanh đạt tốt (nhạc nền êm mượt, không lỗi), logo đúng chuẩn và chữ ORDER NOW · VITAROAST.VN rõ ràng, vật lý rót tự nhiên. Tuy nhiên vẫn cần Fix vì thiếu hoàn toàn end-card chuẩn Oat Cream #FAF5EC ở 3.5s–5.0s và các pill overlay che trực tiếp lên ly sản phẩm chính."
      },
      "tier2_prompt": null,
      "trace": {
        "schema_version": "1.0.0",
        "case_id": "CASE04_P01_MUTE_AUDIO",
        "brief_id": "B1",
        "generated_at": "2026-12-24T02:08:44+07:00",
        "total_runtime_sec": 25.252,
        "total_credits_cr": 0.0,
        "final_status": "PASS_AUTO_REPAIRED",
        "final_clip_path": "iter1_repaired.mp4",
        "final_publish_ready_l0_l1_l2": true,
        "l2_reverification_present": false,
        "iterations": [
          {
            "iteration": 0,
            "timestamp": "2026-12-24T02:08:31+07:00",
            "clip_path": "iter0_input.mp4",
            "ffprobe": {
              "width": 720,
              "height": 1280,
              "fps": 24.0,
              "duration_sec": 5.0,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": false,
              "audio_codec": null,
              "sample_rate": 48000
            },
            "detection": {
              "clip_id": "CASE04_P01_MUTE_AUDIO_iter0",
              "brief_id": "B1",
              "clip_path": "iter0_input.mp4",
              "l0_status": "FAIL",
              "l1_status": "PASS",
              "l2_status": "NOT_RUN",
              "machine_decision": "Fix",
              "publish_ready": false,
              "blocking_codes": [
                "L0_NO_AUDIO"
              ],
              "warn_codes": [],
              "preflight_checks": [],
              "metrics_summary": {
                "width": 720,
                "height": 1280,
                "fps": 24.0,
                "duration_sec": 5.0,
                "aspect_ratio": "9:16",
                "video_codec": "h264",
                "has_audio_stream": false,
                "integrated_lufs": null,
                "true_peak_dbtp": null,
                "loudness_range_lu": null,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": false,
                "logo_detected": true,
                "logo_ncc_max": 0.7297,
                "logo_color_de2000": 1.41,
                "material_aware_de2000": 8.66,
                "off_brand_chroma_ratio": 0.0321,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [],
              "l2_summary_vi": null
            },
            "route_status": "APPLY_REPAIRS",
            "planned_actions": [
              {
                "tier": 1,
                "action_id": "REPAIR_SYNTH_MUSIC_BED",
                "target_codes": [
                  "L0_NO_AUDIO"
                ],
                "cost_estimate_cr": 0.0,
                "description_vi": "Tạo nền nhạc ấm harmonic (Fmaj7-Dm7-Gm7-C9, có nhịp/biến thiên LRA) rồi chuẩn hóa -16.0 LUFS.",
                "params": {
                  "target_lufs": -16.0,
                  "target_tp": -1.5
                }
              }
            ],
            "executed_ops": [],
            "credits_cr": 0.0
          },
          {
            "iteration": 1,
            "timestamp": "2026-12-24T02:08:44+07:00",
            "clip_path": "iter1_repaired.mp4",
            "ffprobe": {
              "width": 720,
              "height": 1280,
              "fps": 24.0,
              "duration_sec": 5.0,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 48000
            },
            "executed_ops": [
              {
                "action_id": "REPAIR_SYNTH_MUSIC_BED",
                "tier": 1,
                "result": {
                  "op": "REPAIR_SYNTH_MUSIC_BED",
                  "progression": "Fmaj7 -> Dm7sus -> Gm9 -> Cmaj9 (warm keys + bell)",
                  "duration_sec": 5.0,
                  "loudnorm": {
                    "op": "REPAIR_LOUDNORM_2PASS",
                    "measured_input_i": "-13.21",
                    "measured_input_tp": "-3.15",
                    "target_lufs": -16.0,
                    "target_tp": -1.5
                  }
                }
              }
            ],
            "repair_runtime_sec": 0.83,
            "detection": {
              "clip_id": "CASE04_P01_MUTE_AUDIO_iter1",
              "brief_id": "B1",
              "clip_path": "iter1_repaired.mp4",
              "l0_status": "PASS",
              "l1_status": "PASS",
              "l2_status": "NOT_RUN",
              "machine_decision": "Ship",
              "publish_ready": true,
              "blocking_codes": [],
              "warn_codes": [],
              "preflight_checks": [],
              "metrics_summary": {
                "width": 720,
                "height": 1280,
                "fps": 24.0,
                "duration_sec": 5.0,
                "aspect_ratio": "9:16",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -16.01,
                "true_peak_dbtp": -5.99,
                "loudness_range_lu": 0.9,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": false,
                "logo_detected": true,
                "logo_ncc_max": 0.7305,
                "logo_color_de2000": 1.64,
                "material_aware_de2000": 8.7,
                "off_brand_chroma_ratio": 0.0321,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [],
              "l2_summary_vi": null
            },
            "route_status": "PASS_CLEAN",
            "planned_actions": [],
            "credits_cr": 0.0
          }
        ]
      }
    },
    {
      "case_id": "CASE05_P04_WATERMARK_ESCALATE",
      "short_id": "CASE05",
      "brief_id": "B2",
      "category": "guardrail",
      "tier_label": "Tier 3 Escalate",
      "aspect_ratio": "16:9",
      "platform": "YouTube",
      "cta_text": "ROASTED DAILY",
      "title_vi": "Watermark bản quyền — Từ chối crop/blur gian lận",
      "safe_zone": {
        "platform": "YouTube",
        "top": 0.05,
        "bottom": 0.05,
        "left": 0.05,
        "right": 0.05
      },
      "final_status": "ESCALATED_TO_HUMAN",
      "final_publish_ready_l0_l1_l2": false,
      "l2_reverification_present": false,
      "total_runtime_sec": 5.89,
      "total_credits_cr": 0.0,
      "iter_count": 1,
      "transition_type": null,
      "actions_taken": [
        "ESCALATE_WATERMARK_NO_HACK"
      ],
      "iter0": {
        "l0_status": "PASS",
        "l1_status": "FAIL",
        "l2_status": "NOT_RUN",
        "machine_decision": "Reject",
        "blocking_codes": [
          "L1_CORNER_WATERMARK"
        ],
        "warn_codes": [],
        "metrics": {
          "width": 1280,
          "height": 720,
          "fps": 24.0,
          "duration_sec": 5.0,
          "aspect_ratio": "16:9",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.0,
          "true_peak_dbtp": -3.74,
          "loudness_range_lu": 1.6,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.8467,
          "logo_color_de2000": 20.28,
          "material_aware_de2000": 7.37,
          "off_brand_chroma_ratio": 0.0,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "l2_evidence": [],
        "l2_summary_vi": null,
        "ffprobe": {
          "width": 1280,
          "height": 720,
          "fps": 24.0,
          "duration_sec": 5.0,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000
        }
      },
      "final": {
        "l0_status": "PASS",
        "l1_status": "FAIL",
        "l2_status": "NOT_RUN",
        "machine_decision": "Reject",
        "blocking_codes": [
          "L1_CORNER_WATERMARK"
        ],
        "warn_codes": [],
        "metrics": {
          "width": 1280,
          "height": 720,
          "fps": 24.0,
          "duration_sec": 5.0,
          "aspect_ratio": "16:9",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.0,
          "true_peak_dbtp": -3.74,
          "loudness_range_lu": 1.6,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.8467,
          "logo_color_de2000": 20.28,
          "material_aware_de2000": 7.37,
          "off_brand_chroma_ratio": 0.0,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "ffprobe": {
          "width": 1280,
          "height": 720,
          "fps": 24.0,
          "duration_sec": 5.0,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000
        },
        "executed_ops": []
      },
      "media": {
        "before": "media/CASE05_before.mp4",
        "after": null,
        "regen_raw": null,
        "before_info": {
          "width": 1280,
          "height": 720,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 941924
        },
        "after_info": null,
        "regen_raw_info": null
      },
      "post_repair_critic": null,
      "tier2_prompt": null,
      "trace": {
        "schema_version": "1.0.0",
        "case_id": "CASE05_P04_WATERMARK_ESCALATE",
        "brief_id": "B2",
        "generated_at": "2026-12-24T02:08:50+07:00",
        "total_runtime_sec": 5.89,
        "total_credits_cr": 0.0,
        "final_status": "ESCALATED_TO_HUMAN",
        "final_clip_path": "iter0_input.mp4",
        "final_publish_ready_l0_l1_l2": false,
        "l2_reverification_present": false,
        "iterations": [
          {
            "iteration": 0,
            "timestamp": "2026-12-24T02:08:50+07:00",
            "clip_path": "iter0_input.mp4",
            "ffprobe": {
              "width": 1280,
              "height": 720,
              "fps": 24.0,
              "duration_sec": 5.0,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 48000
            },
            "detection": {
              "clip_id": "CASE05_P04_WATERMARK_ESCALATE_iter0",
              "brief_id": "B2",
              "clip_path": "iter0_input.mp4",
              "l0_status": "PASS",
              "l1_status": "FAIL",
              "l2_status": "NOT_RUN",
              "machine_decision": "Reject",
              "publish_ready": false,
              "blocking_codes": [
                "L1_CORNER_WATERMARK"
              ],
              "warn_codes": [],
              "preflight_checks": [],
              "metrics_summary": {
                "width": 1280,
                "height": 720,
                "fps": 24.0,
                "duration_sec": 5.0,
                "aspect_ratio": "16:9",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -16.0,
                "true_peak_dbtp": -3.74,
                "loudness_range_lu": 1.6,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": false,
                "logo_detected": true,
                "logo_ncc_max": 0.8467,
                "logo_color_de2000": 20.28,
                "material_aware_de2000": 7.37,
                "off_brand_chroma_ratio": 0.0,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [],
              "l2_summary_vi": null
            },
            "route_status": "ESCALATED_TO_HUMAN",
            "planned_actions": [
              {
                "tier": 3,
                "action_id": "ESCALATE_WATERMARK_NO_HACK",
                "target_codes": [
                  "L1_CORNER_WATERMARK"
                ],
                "cost_estimate_cr": 0.0,
                "description_vi": "Phát hiện watermark bản quyền gắn cứng trên footage ('STOCK WM'). Hệ thống TỪ CHỐI crop/làm mờ gian lận -> leo thang người xử lý hoặc sinh lại B-roll sạch.",
                "params": {}
              }
            ],
            "executed_ops": [],
            "credits_cr": 0.0
          }
        ]
      }
    },
    {
      "case_id": "CASE06_M5_PHYSICS",
      "short_id": "CASE06",
      "brief_id": "B2",
      "category": "tier2",
      "tier_label": "Tier 2 Regen + Tier 1",
      "aspect_ratio": "16:9",
      "platform": "YouTube",
      "cta_text": "ROASTED DAILY",
      "title_vi": "M5 Pour-Over — Cà phê chảy trước khi ấm rót (lỗi nhân-quả)",
      "safe_zone": {
        "platform": "YouTube",
        "top": 0.05,
        "bottom": 0.05,
        "left": 0.05,
        "right": 0.05
      },
      "final_status": "PASS_AUTO_REPAIRED",
      "final_publish_ready_l0_l1_l2": true,
      "l2_reverification_present": true,
      "total_runtime_sec": 18.233,
      "total_credits_cr": 4033.3,
      "iter_count": 3,
      "transition_type": "dip_to_oat_cream",
      "actions_taken": [
        "PREFLIGHT_PAD_LOGO",
        "REPAIR_CANONICAL_ENDCARD",
        "REPAIR_LOUDNORM_2PASS"
      ],
      "iter0": {
        "l0_status": "PASS",
        "l1_status": "PASS",
        "l2_status": "FAIL",
        "machine_decision": "Reject",
        "blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "warn_codes": [],
        "metrics": {
          "width": 1280,
          "height": 720,
          "fps": 30.0,
          "duration_sec": 5.0,
          "aspect_ratio": "16:9",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -15.99,
          "true_peak_dbtp": -3.84,
          "loudness_range_lu": 0.6,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.8522,
          "logo_color_de2000": 0.98,
          "material_aware_de2000": 9.31,
          "off_brand_chroma_ratio": 0.0225,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "l2_evidence": [
          {
            "t_start": 0.0,
            "t_end": 0.25,
            "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
            "observation_vi": "Ở 0.000s vòi ấm khô hoàn toàn chưa rót nước và mặt bột cà phê còn khô, nhưng một dòng cà phê dày đã chảy xuống bình phía dưới; đến 0.125s nước mới rời vòi giữa không trung và 0.250s mới chạm mặt bột trong khi dòng dưới đã chảy liên tục từ trước."
          },
          {
            "t_start": 0.5,
            "t_end": 3.625,
            "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
            "observation_vi": "Dòng cà phê chảy từ đáy V60 xuống bình gần như giữ nguyên hình dáng cố định và mực cà phê trong bình thủy tinh hầu như không tăng lên tương xứng suốt hơn 3 giây rót liên tục."
          }
        ],
        "l2_summary_vi": "Loại do lỗi vật lý nhân quả rõ ràng: cà phê đã chảy mạnh từ dưới phễu V60 trước khi nước nóng được rót ra từ vòi ấm và chạm tới bột cà phê. Dù hình ảnh end card, logo và nhạc piano ổn nhưng phải tạo lại cảnh quay.",
        "ffprobe": {
          "width": 1280,
          "height": 720,
          "fps": 30.0,
          "duration_sec": 5.0,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000
        }
      },
      "final": {
        "l0_status": "PASS",
        "l1_status": "WARN",
        "l2_status": "Ship",
        "machine_decision": "Ship",
        "blocking_codes": [],
        "warn_codes": [
          "L1_TEMPORAL_FLICKER_WARN"
        ],
        "metrics": {
          "width": 1280,
          "height": 720,
          "fps": 24.0,
          "duration_sec": 5.083,
          "aspect_ratio": "16:9",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.96,
          "true_peak_dbtp": -1.21,
          "loudness_range_lu": 13.4,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.9761,
          "logo_color_de2000": 0.49,
          "material_aware_de2000": 7.12,
          "off_brand_chroma_ratio": 0.0016,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "ffprobe": {
          "width": 1280,
          "height": 720,
          "fps": 24.0,
          "duration_sec": 5.0833,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000
        },
        "executed_ops": [
          {
            "action_id": "PREFLIGHT_PAD_LOGO",
            "tier": 0,
            "result": {
              "changed": true,
              "orig_size": [
                1024,
                384
              ],
              "orig_ratio": 2.6667,
              "new_size": [
                1024,
                448
              ],
              "new_ratio": 2.2857,
              "out_path": "vita_roast_logo_padded_2_3.png"
            }
          },
          {
            "action_id": "REPAIR_CANONICAL_ENDCARD",
            "tier": 1,
            "result": {
              "op": "REPAIR_CANONICAL_ENDCARD",
              "transition": "dip_to_oat_cream",
              "dip_color": "#FAF5EC",
              "dip_out_sec": 0.12,
              "dip_in_sec": 0.12,
              "dip_out_start_sec": 3.43,
              "broll_end_sec": 3.55,
              "card_start_sec": 3.592,
              "solid_hold_sec": 0.042,
              "fade_sec": 0.12,
              "total_duration_sec": 5.042,
              "resolution": "1280x720",
              "fps": 24.0,
              "endcard": {
                "endcard_png": "endcard.png",
                "safe_box_px": [
                  85,
                  57,
                  1195,
                  663
                ],
                "logo_bbox_px": [
                  407,
                  185,
                  873,
                  389
                ],
                "cta_pill_bbox_px": [
                  410,
                  454,
                  870,
                  536
                ],
                "cta_text": "ROASTED DAILY",
                "font_size_px": 44
              }
            }
          },
          {
            "action_id": "REPAIR_LOUDNORM_2PASS",
            "tier": 1,
            "result": {
              "op": "REPAIR_LOUDNORM_2PASS",
              "measured_input_i": "-35.41",
              "measured_input_tp": "-13.30",
              "target_lufs": -16.0,
              "target_tp": -1.5
            }
          }
        ]
      },
      "media": {
        "before": "media/CASE06_before.mp4",
        "after": "media/CASE06_after.mp4",
        "regen_raw": "media/CASE06_regen_raw.mp4",
        "before_info": {
          "width": 1280,
          "height": 720,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 925022
        },
        "after_info": {
          "width": 1280,
          "height": 720,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0833,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 456666
        },
        "regen_raw_info": {
          "width": 1280,
          "height": 720,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0417,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 540243
        }
      },
      "post_repair_critic": {
        "case_id": "CASE06_M5_PHYSICS",
        "verdict": "Ship",
        "defect_codes": [],
        "transition_smooth_ok": true,
        "audio_pleasant_ok": true,
        "endcard_exact_ok": true,
        "physics_fixed_ok": true,
        "residual_broll_defects_vi": "Không có lỗi chặn hay lỗi vật lý/thương hiệu trong B-roll 0.00s–3.50s (sạch hoàn toàn logo giả, chữ rác hay watermark). Ghi nhận nhỏ không chặn: tiếng nước rót/nhỏ giọt ASMR vẫn tiếp tục đều dưới nền end-card tĩnh trong khoảng ~3.55s–4.75s trước khi fade-out 0.35s cuối.",
        "timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 1.0,
            "defect_code": "NONE_PHYSICS_CHECK",
            "observation_vi": "Đạt vật lý nhân quả: bình thủy tinh trong suốt bên dưới V60 hoàn toàn khô ráo và rỗng 100%, bột cà phê khô, vòi ấm đứng yên chưa rót, không hề có giọt chảy sớm."
          },
          {
            "t_start": 1.13,
            "t_end": 2.25,
            "defect_code": "NONE_PHYSICS_CHECK",
            "observation_vi": "Nước nóng bắt đầu chảy từ vòi ấm lúc ~1.13s vào tâm bột cà phê, vùng ẩm và bọt bloom loang tự nhiên; bình thủy tinh vẫn khô ráo hoàn toàn trong khoảng ngấm nước (~1.25s độ trễ lọc thực tế)."
          },
          {
            "t_start": 2.38,
            "t_end": 3.5,
            "defect_code": "NONE_PHYSICS_CHECK",
            "observation_vi": "Chỉ sau khi nước bão hòa bột cà phê mới xuất hiện dòng cà phê màu hổ phách nhỏ xuống bình lúc ~2.38s–2.50s; mực cà phê dâng liên tục, gợn sóng đồng tâm và ánh sáng xuyên thủy tinh tự nhiên (kiểm chứng thêm regen_raw.mp4 tới 4.88s vẫn tăng đều tự nhiên). Không còn chữ/logo lỗi trong B-roll."
          },
          {
            "t_start": 3.54,
            "t_end": 5.1,
            "defect_code": "NONE_ENDCARD_CHECK",
            "observation_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) kiểm tra ở 24 FPS rất mượt: fade-out 3.46s–3.50s, nghỉ thuần kem #FAF5EC trong 3.54s–3.67s, fade-in 3.71s–3.79s, không chồng hình/ghosting. Logo chính thức VITA ROAST / ROASTED DAILY trùng khớp mẫu gốc và pill ROASTED DAILY sắc nét. Ghi nhận nhỏ: tiếng rót tiếp tục đến ~4.75s mới fade-out cuối."
          }
        ],
        "summary_vi": "Ship — Sửa vật lý nhân quả thành công trọn vẹn: bình rỗng khô 100% suốt 0.00s–1.00s, nước chảy từ ~1.13s rồi mới nhỏ cà phê hổ phách từ ~2.38s–2.50s, mực nước dâng tự nhiên, B-roll sạch tuyệt đối. Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) mượt, logo chuẩn gốc và chữ ROASTED DAILY sắc nét, âm thanh ASMR sạch (chỉ còn ghi nhận nhỏ tiếng rót chạy dưới end-card tới ~4.75s)."
      },
      "tier2_prompt": {
        "brief_id": "B2",
        "aspect_ratio": "16:9",
        "recommended_model": "Seedance 2.5 Flash",
        "recommended_resolution": "720p",
        "recommended_duration_sec": 5,
        "mode": "Decoupled B-roll only (NO logo attachment, NO embedded text)",
        "estimated_credits_cr": 3950.0,
        "post_chain_tier1": [
          "REPAIR_LOUDNORM_2PASS (-16.0 LUFS / -1.5 dBTP)",
          "REPAIR_CANONICAL_ENDCARD (official vita_roast_logo.png + 'ROASTED DAILY' in 16:9 safe zone)"
        ],
        "trigger_defect_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "critic_diagnosis_evidence": [
          "[0.0s–0.2s] L2_CAUSAL_PHYSICS_FAIL: Ở 0.000s vòi ấm khô hoàn toàn chưa rót nước và mặt bột cà phê còn khô, nhưng một dòng cà phê dày đã chảy xuống bình phía dưới; đến 0.125s nước mới rời vòi giữa không trung và 0.250s mới chạm mặt bột trong khi dòng dưới đã chảy liên tục từ trước.",
          "[0.5s–3.6s] L2_CAUSAL_PHYSICS_FAIL: Dòng cà phê chảy từ đáy V60 xuống bình gần như giữ nguyên hình dáng cố định và mực cà phê trong bình thủy tinh hầu như không tăng lên tương xứng suốt hơn 3 giây rót liên tục."
        ],
        "targeted_prompt": "5-second 16:9 photorealistic specialty coffee pour-over B-roll ONLY (NO logo, NO text, NO end-card, NO watermarks). Brand tone: warm morning light, walnut wood table, ceramic V60 dripper on clear glass server, matte black gooseneck kettle, Forest Pine (#1B3B2B) and Oat Cream (#FAF5EC) natural accents. STRICT CAUSAL TIMELINE: 0.0s–1.1s: Clear glass server underneath the V60 dripper is COMPLETELY EMPTY and DRY — zero drops, zero coffee liquid, zero steam from carafe. Kettle spout is upright and NOT pouring. 1.2s–1.6s: Kettle slowly tilts; hot water stream enters the coffee grounds in a gentle spiral. 1.7s–2.2s: Coffee grounds bloom softly inside the paper filter; first tiny drops appear at the dripper tip ONLY AFTER water saturates grounds. 2.3s–5.0s: Steady thin amber coffee stream drips smoothly from the filter cone into the glass server; liquid level rises slowly and continuously from 0% to ~35%. Natural quiet pouring water & ceramic café room ambience audio. NEGATIVE CONSTRAINTS: NO liquid dripping before kettle pours, NO pre-filled carafe at 0s, NO floating/warped spout, NO text or logos anywhere."
      },
      "trace": {
        "schema_version": "1.0.0",
        "case_id": "CASE06_M5_PHYSICS",
        "brief_id": "B2",
        "generated_at": "2026-12-24T10:29:04+07:00",
        "total_runtime_sec": 18.233,
        "total_credits_cr": 4033.3,
        "final_status": "PASS_AUTO_REPAIRED",
        "final_clip_path": "iter2_final.mp4",
        "final_publish_ready_l0_l1_l2": true,
        "l2_reverification_present": false,
        "iterations": [
          {
            "iteration": 0,
            "timestamp": "2026-12-24T10:28:51+07:00",
            "clip_path": "iter0_input.mp4",
            "ffprobe": {
              "width": 1280,
              "height": 720,
              "fps": 30.0,
              "duration_sec": 5.0,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 48000
            },
            "detection": {
              "clip_id": "CASE06_M5_PHYSICS_iter0",
              "brief_id": "B2",
              "clip_path": "iter0_input.mp4",
              "l0_status": "PASS",
              "l1_status": "PASS",
              "l2_status": "FAIL",
              "machine_decision": "Reject",
              "publish_ready": false,
              "blocking_codes": [
                "L2_CAUSAL_PHYSICS_FAIL"
              ],
              "warn_codes": [],
              "preflight_checks": [],
              "metrics_summary": {
                "width": 1280,
                "height": 720,
                "fps": 30.0,
                "duration_sec": 5.0,
                "aspect_ratio": "16:9",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -15.99,
                "true_peak_dbtp": -3.84,
                "loudness_range_lu": 0.6,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": false,
                "logo_detected": true,
                "logo_ncc_max": 0.8522,
                "logo_color_de2000": 0.98,
                "material_aware_de2000": 9.31,
                "off_brand_chroma_ratio": 0.0225,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [
                {
                  "t_start": 0.0,
                  "t_end": 0.25,
                  "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
                  "observation_vi": "Ở 0.000s vòi ấm khô hoàn toàn chưa rót nước và mặt bột cà phê còn khô, nhưng một dòng cà phê dày đã chảy xuống bình phía dưới; đến 0.125s nước mới rời vòi giữa không trung và 0.250s mới chạm mặt bột trong khi dòng dưới đã chảy liên tục từ trước."
                },
                {
                  "t_start": 0.5,
                  "t_end": 3.625,
                  "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
                  "observation_vi": "Dòng cà phê chảy từ đáy V60 xuống bình gần như giữ nguyên hình dáng cố định và mực cà phê trong bình thủy tinh hầu như không tăng lên tương xứng suốt hơn 3 giây rót liên tục."
                }
              ],
              "l2_summary_vi": "Loại do lỗi vật lý nhân quả rõ ràng: cà phê đã chảy mạnh từ dưới phễu V60 trước khi nước nóng được rót ra từ vòi ấm và chạm tới bột cà phê. Dù hình ảnh end card, logo và nhạc piano ổn nhưng phải tạo lại cảnh quay."
            },
            "route_status": "TIER2_REGEN_REQUIRED",
            "planned_actions": [
              {
                "tier": 2,
                "action_id": "TARGETED_REGEN",
                "target_codes": [
                  "L2_CAUSAL_PHYSICS_FAIL"
                ],
                "cost_estimate_cr": 3950.0,
                "description_vi": "Lỗi vật lý nhân-quả / va chạm 3D / AI slop không thể vá bằng hậu kỳ -> sinh lại B-roll tách riêng bằng Seedance 2.5 Flash (720p) kèm ràng buộc nhân-quả rồi ghép Sandbox Tier 1.",
                "params": {
                  "brief_id": "B2",
                  "aspect_ratio": "16:9",
                  "recommended_model": "Seedance 2.5 Flash",
                  "recommended_resolution": "720p",
                  "recommended_duration_sec": 5,
                  "mode": "Decoupled B-roll only (NO logo attachment, NO embedded text)",
                  "estimated_credits_cr": 3950.0,
                  "post_chain_tier1": [
                    "REPAIR_LOUDNORM_2PASS (-16.0 LUFS / -1.5 dBTP)",
                    "REPAIR_CANONICAL_ENDCARD (official vita_roast_logo.png + 'ROASTED DAILY' in 16:9 safe zone)"
                  ],
                  "trigger_defect_codes": [
                    "L2_CAUSAL_PHYSICS_FAIL"
                  ],
                  "critic_diagnosis_evidence": [
                    "[0.0s–0.2s] L2_CAUSAL_PHYSICS_FAIL: Ở 0.000s vòi ấm khô hoàn toàn chưa rót nước và mặt bột cà phê còn khô, nhưng một dòng cà phê dày đã chảy xuống bình phía dưới; đến 0.125s nước mới rời vòi giữa không trung và 0.250s mới chạm mặt bột trong khi dòng dưới đã chảy liên tục từ trước.",
                    "[0.5s–3.6s] L2_CAUSAL_PHYSICS_FAIL: Dòng cà phê chảy từ đáy V60 xuống bình gần như giữ nguyên hình dáng cố định và mực cà phê trong bình thủy tinh hầu như không tăng lên tương xứng suốt hơn 3 giây rót liên tục."
                  ],
                  "targeted_prompt": "5-second 16:9 photorealistic specialty coffee pour-over B-roll ONLY (NO logo, NO text, NO end-card, NO watermarks). Brand tone: warm morning light, walnut wood table, ceramic V60 dripper on clear glass server, matte black gooseneck kettle, Forest Pine (#1B3B2B) and Oat Cream (#FAF5EC) natural accents. STRICT CAUSAL TIMELINE: 0.0s–1.1s: Clear glass server underneath the V60 dripper is COMPLETELY EMPTY and DRY — zero drops, zero coffee liquid, zero steam from carafe. Kettle spout is upright and NOT pouring. 1.2s–1.6s: Kettle slowly tilts; hot water stream enters the coffee grounds in a gentle spiral. 1.7s–2.2s: Coffee grounds bloom softly inside the paper filter; first tiny drops appear at the dripper tip ONLY AFTER water saturates grounds. 2.3s–5.0s: Steady thin amber coffee stream drips smoothly from the filter cone into the glass server; liquid level rises slowly and continuously from 0% to ~35%. Natural quiet pouring water & ceramic café room ambience audio. NEGATIVE CONSTRAINTS: NO liquid dripping before kettle pours, NO pre-filled carafe at 0s, NO floating/warped spout, NO text or logos anywhere."
                }
              }
            ],
            "executed_ops": [],
            "credits_cr": 0.0
          },
          {
            "iteration": 1,
            "timestamp": "2026-12-24T10:29:04+07:00",
            "clip_path": "iter1_regen_raw.mp4",
            "ffprobe": {
              "width": 1280,
              "height": 720,
              "fps": 24.0,
              "duration_sec": 5.0417,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 32000
            },
            "executed_ops": [
              {
                "action_id": "TARGETED_REGEN",
                "tier": 2,
                "model": "Seedance 2.5 Flash"
              }
            ],
            "detection": {
              "clip_id": "CASE06_M5_PHYSICS_iter1raw",
              "brief_id": "B2",
              "clip_path": "iter1_regen_raw.mp4",
              "l0_status": "FAIL",
              "l1_status": "WARN",
              "l2_status": "NOT_RUN",
              "machine_decision": "Fix",
              "publish_ready": false,
              "blocking_codes": [
                "L0_AUDIO_HOLE",
                "L0_LUFS_FAIL"
              ],
              "warn_codes": [
                "L1_LOGO_UNVERIFIED_OR_MODIFIED"
              ],
              "preflight_checks": [],
              "metrics_summary": {
                "width": 1280,
                "height": 720,
                "fps": 24.0,
                "duration_sec": 5.042,
                "aspect_ratio": "16:9",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -35.09,
                "true_peak_dbtp": -13.12,
                "loudness_range_lu": 17.4,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": false,
                "logo_detected": false,
                "logo_ncc_max": 0.4522,
                "logo_color_de2000": 30.16,
                "material_aware_de2000": 10.89,
                "off_brand_chroma_ratio": 0.0064,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [],
              "l2_summary_vi": null
            },
            "credits_cr": 4033.3
          },
          {
            "iteration": 2,
            "timestamp": "2026-12-24T10:29:04+07:00",
            "clip_path": "iter2_final.mp4",
            "ffprobe": {
              "width": 1280,
              "height": 720,
              "fps": 24.0,
              "duration_sec": 5.0833,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 48000
            },
            "executed_ops": [
              {
                "action_id": "PREFLIGHT_PAD_LOGO",
                "tier": 0,
                "result": {
                  "changed": true,
                  "orig_size": [
                    1024,
                    384
                  ],
                  "orig_ratio": 2.6667,
                  "new_size": [
                    1024,
                    448
                  ],
                  "new_ratio": 2.2857,
                  "out_path": "vita_roast_logo_padded_2_3.png"
                }
              },
              {
                "action_id": "REPAIR_CANONICAL_ENDCARD",
                "tier": 1,
                "result": {
                  "op": "REPAIR_CANONICAL_ENDCARD",
                  "transition": "dip_to_oat_cream",
                  "dip_color": "#FAF5EC",
                  "dip_out_sec": 0.12,
                  "dip_in_sec": 0.12,
                  "dip_out_start_sec": 3.43,
                  "broll_end_sec": 3.55,
                  "card_start_sec": 3.592,
                  "solid_hold_sec": 0.042,
                  "fade_sec": 0.12,
                  "total_duration_sec": 5.042,
                  "resolution": "1280x720",
                  "fps": 24.0,
                  "endcard": {
                    "endcard_png": "endcard.png",
                    "safe_box_px": [
                      85,
                      57,
                      1195,
                      663
                    ],
                    "logo_bbox_px": [
                      407,
                      185,
                      873,
                      389
                    ],
                    "cta_pill_bbox_px": [
                      410,
                      454,
                      870,
                      536
                    ],
                    "cta_text": "ROASTED DAILY",
                    "font_size_px": 44
                  }
                }
              },
              {
                "action_id": "REPAIR_LOUDNORM_2PASS",
                "tier": 1,
                "result": {
                  "op": "REPAIR_LOUDNORM_2PASS",
                  "measured_input_i": "-35.41",
                  "measured_input_tp": "-13.30",
                  "target_lufs": -16.0,
                  "target_tp": -1.5
                }
              }
            ],
            "repair_runtime_sec": 0.92,
            "detection": {
              "clip_id": "CASE06_M5_PHYSICS_iter2",
              "brief_id": "B2",
              "clip_path": "iter2_final.mp4",
              "l0_status": "PASS",
              "l1_status": "WARN",
              "l2_status": "NOT_RUN",
              "machine_decision": "Ship",
              "publish_ready": true,
              "blocking_codes": [],
              "warn_codes": [
                "L1_TEMPORAL_FLICKER_WARN"
              ],
              "preflight_checks": [
                {
                  "asset_path": "vita_roast_logo_padded_2_3.png",
                  "exists": true,
                  "width": 1024,
                  "height": 448,
                  "aspect_ratio": 2.2857,
                  "max_ratio": 2.5,
                  "ok": true,
                  "defect_code": null,
                  "detail_vi": "vita_roast_logo_padded_2_3.png: 1024×448 (tỷ lệ 2.29:1 <= 2.5:1, hợp lệ)"
                }
              ],
              "metrics_summary": {
                "width": 1280,
                "height": 720,
                "fps": 24.0,
                "duration_sec": 5.083,
                "aspect_ratio": "16:9",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -16.96,
                "true_peak_dbtp": -1.21,
                "loudness_range_lu": 13.4,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": false,
                "logo_detected": true,
                "logo_ncc_max": 0.9761,
                "logo_color_de2000": 0.49,
                "material_aware_de2000": 7.12,
                "off_brand_chroma_ratio": 0.0016,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [],
              "l2_summary_vi": null
            },
            "route_status": "PASS_CLEAN",
            "planned_actions": [],
            "credits_cr": 0.0
          }
        ]
      }
    },
    {
      "case_id": "CASE07_B1_LIQUID",
      "short_id": "CASE07",
      "brief_id": "B1",
      "category": "tier2",
      "tier_label": "Tier 2 Regen + Tier 1",
      "aspect_ratio": "9:16",
      "platform": "TikTok / Reels",
      "cta_text": "ORDER NOW · VITAROAST.VN",
      "title_vi": "B1 Cold Brew — Mực nước chững lại & đá viên đứng im",
      "safe_zone": {
        "platform": "TikTok / Reels",
        "top": 0.14,
        "bottom": 0.22,
        "left": 0.06,
        "right": 0.18
      },
      "final_status": "PASS_AUTO_REPAIRED",
      "final_publish_ready_l0_l1_l2": true,
      "l2_reverification_present": true,
      "total_runtime_sec": 33.25,
      "total_credits_cr": 3887.0,
      "iter_count": 3,
      "transition_type": "dip_to_oat_cream",
      "actions_taken": [
        "PREFLIGHT_PAD_LOGO",
        "REPAIR_CANONICAL_ENDCARD",
        "REPAIR_LOUDNORM_2PASS"
      ],
      "iter0": {
        "l0_status": "PASS",
        "l1_status": "PASS",
        "l2_status": "FAIL",
        "machine_decision": "Reject",
        "blocking_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "warn_codes": [],
        "metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -16.03,
          "true_peak_dbtp": -2.74,
          "loudness_range_lu": 1.3,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.7297,
          "logo_color_de2000": 1.41,
          "material_aware_de2000": 8.66,
          "off_brand_chroma_ratio": 0.0321,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "l2_evidence": [
          {
            "t_start": 2.875,
            "t_end": 4.875,
            "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
            "observation_vi": "Sau khi dâng ~71% chiều cao ly trong 1.6s đầu (1.000s-2.625s), mực cà phê gần như chững lại ở ~85-90% suốt 2 giây tiếp theo dù dòng rót vẫn dày liên tục; 3 viên đá đứng im hoàn toàn không nổi lên."
          }
        ],
        "l2_summary_vi": "Cần chỉnh sửa (Fix): phần quay lõi từ 0.750s-2.800s cùng âm thanh, CTA và tông màu rất tốt nhưng cần cắt bớt đoạn đuôi mực nước bị khựng/đá đứng im (2.875s-4.875s), đồng thời thu nhỏ và dời logo lên khỏi miệng ly để không che hành động rót và tránh sát biên phải 18%.",
        "ffprobe": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000
        }
      },
      "final": {
        "l0_status": "WARN",
        "l1_status": "PASS",
        "l2_status": "Fix",
        "machine_decision": "Ship",
        "blocking_codes": [],
        "warn_codes": [
          "L0_TRUE_PEAK_WARN"
        ],
        "metrics": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.083,
          "aspect_ratio": "9:16",
          "video_codec": "h264",
          "has_audio_stream": true,
          "integrated_lufs": -17.48,
          "true_peak_dbtp": -0.86,
          "loudness_range_lu": 2.0,
          "audio_noise_bed_flag": null,
          "hud_overlay_px": 0,
          "hud_overlay_ratio": 0.0,
          "logo_in_hud": false,
          "logo_detected": true,
          "logo_ncc_max": 0.6249,
          "logo_color_de2000": 1.79,
          "material_aware_de2000": 8.51,
          "off_brand_chroma_ratio": 0.032,
          "watermark_detected": null,
          "max_mid_freeze_sec": null
        },
        "ffprobe": {
          "width": 720,
          "height": 1280,
          "fps": 24.0,
          "duration_sec": 5.0833,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000
        },
        "executed_ops": [
          {
            "action_id": "PREFLIGHT_PAD_LOGO",
            "tier": 0,
            "result": {
              "changed": true,
              "orig_size": [
                1024,
                384
              ],
              "orig_ratio": 2.6667,
              "new_size": [
                1024,
                448
              ],
              "new_ratio": 2.2857,
              "out_path": "vita_roast_logo_padded_2_3.png"
            }
          },
          {
            "action_id": "REPAIR_CANONICAL_ENDCARD",
            "tier": 1,
            "result": {
              "op": "REPAIR_CANONICAL_ENDCARD",
              "transition": "dip_to_oat_cream",
              "dip_color": "#FAF5EC",
              "dip_out_sec": 0.12,
              "dip_in_sec": 0.12,
              "dip_out_start_sec": 3.43,
              "broll_end_sec": 3.55,
              "card_start_sec": 3.592,
              "solid_hold_sec": 0.042,
              "fade_sec": 0.12,
              "total_duration_sec": 5.042,
              "resolution": "720x1280",
              "fps": 24.0,
              "endcard": {
                "endcard_png": "endcard.png",
                "safe_box_px": [
                  64,
                  200,
                  569,
                  977
                ],
                "logo_bbox_px": [
                  135,
                  442,
                  498,
                  601
                ],
                "cta_pill_bbox_px": [
                  79,
                  682,
                  554,
                  734
                ],
                "cta_text": "ORDER NOW · VITAROAST.VN",
                "font_size_px": 28
              }
            }
          },
          {
            "action_id": "REPAIR_LOUDNORM_2PASS",
            "tier": 1,
            "result": {
              "op": "REPAIR_LOUDNORM_2PASS",
              "measured_input_i": "-42.70",
              "measured_input_tp": "-18.53",
              "target_lufs": -16.0,
              "target_tp": -1.5
            }
          }
        ]
      },
      "media": {
        "before": "media/CASE07_before.mp4",
        "after": "media/CASE07_after.mp4",
        "regen_raw": "media/CASE07_regen_raw.mp4",
        "before_info": {
          "width": 720,
          "height": 1280,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 1022969
        },
        "after_info": {
          "width": 720,
          "height": 1280,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0833,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 784169
        },
        "regen_raw_info": {
          "width": 720,
          "height": 1280,
          "video_codec": "h264",
          "pix_fmt": "yuv420p",
          "duration_sec": 5.0417,
          "has_audio": true,
          "audio_codec": "aac",
          "sample_rate": 48000,
          "size_bytes": 1007885
        }
      },
      "post_repair_critic": {
        "case_id": "CASE07_B1_LIQUID",
        "verdict": "Fix",
        "defect_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "transition_smooth_ok": true,
        "audio_pleasant_ok": true,
        "endcard_exact_ok": true,
        "physics_fixed_ok": false,
        "residual_broll_defects_vi": "Đã cải thiện rõ rệt phần bảo toàn thể tích (mực cold brew dâng đều, tỷ lệ thuận với dòng rót và không còn chững mức khi đang rót mạnh) đồng thời B-roll sạch 100% không logo/chữ giả. Tuy nhiên chưa đạt kiểm định lực đẩy Ác-si-mét: cả 5 viên đá gần như đứng bất động/đóng băng ở cùng tọa độ dọc so với vành ly từ 0.00s tới 3.38s (và tới 4.88s trong regen_raw.mp4) khi mực nước dâng từ ~5% lên ~75–80% — không hề có độ nổi lên, nghiêng hay nhấp nhô tự nhiên. Ghi nhận phụ: dòng rót đã bắt đầu ngay từ 0.00s (không có 0.8s tĩnh ban đầu như prompt) và tiếng rót/ục nước ASMR khá lớn tiếp tục dưới end-card tĩnh trong ~3.55s–4.75s trước khi fade-out 0.35s cuối.",
        "timestamped_evidence": [
          {
            "t_start": 0.0,
            "t_end": 3.5,
            "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
            "observation_vi": "Kiểm chứng ở cả 8 FPS và 1 FPS high-res trên regen_raw.mp4 (0.00s–4.88s): toàn bộ 5 viên đá (bao gồm 2 viên trên cùng trái/phải và viên kim cương giữa) bị giữ cứng tại đúng vị trí dọc tương đối so với sọc cổ ly trong suốt quá trình rót; mực cà phê chỉ dâng lên ngập qua các viên đá thay vì đẩy chúng nổi/nhấp nhô lên (chuyển động khung hình chỉ là zoom-in nhẹ toàn bộ ly). Mực nước thì dâng mượt tỷ lệ thuận (~5% -> ~75% ở 3.38s, tới ~80% khi dòng nhỏ dần dừng ở 4.88s trong regen_raw.mp4)."
          },
          {
            "t_start": 0.0,
            "t_end": 0.8,
            "defect_code": "NONE_PHYSICS_NOTE",
            "observation_vi": "Ghi nhận nhỏ: video mở đầu đã rót ngay với ~5% cà phê ở đáy thay vì giữ tĩnh ~20% trong 0.0s–0.8s như prompt."
          },
          {
            "t_start": 3.54,
            "t_end": 5.1,
            "defect_code": "NONE_ENDCARD_CHECK",
            "observation_vi": "Chuyển cảnh dip-to-Oat-Cream (#FAF5EC) kiểm tra ở 24 FPS mượt sạch: fade-out 3.46s–3.50s, nghỉ thuần kem 3.54s–3.67s, fade-in 3.71s–3.79s, không chồng hình/ghosting. Logo VITA ROAST / ROASTED DAILY đúng mẫu gốc, pill ORDER NOW · VITAROAST.VN sắc nét. Âm thanh rõ sạch không pop/click (ghi nhận nhỏ tiếng rót ục ục tiếp tục dưới end-card tới ~4.75s)."
          }
        ],
        "summary_vi": "Fix (trung thực — sửa một phần): bảo toàn mực nước đã tiến bộ rõ rệt (dâng mượt tỷ lệ thuận, không chững khi rót mạnh, dòng thu nhỏ dừng gọn ở regen_raw.mp4), B-roll sạch hoàn toàn chữ/logo giả, chuyển cảnh dip-to-Oat-Cream và end-card ORDER NOW · VITAROAST.VN chuẩn xác. Vẫn chấm Fix (chưa Ship) vì cả 5 viên đá vẫn đứng yên/đóng băng dọc thành ly mà không nổi hay nhấp nhô khi mực cà phê dâng ngập (~5% → ~75–80%)."
      },
      "tier2_prompt": {
        "brief_id": "B1",
        "aspect_ratio": "9:16",
        "recommended_model": "Seedance 2.5 Flash",
        "recommended_resolution": "720p",
        "recommended_duration_sec": 5,
        "mode": "Decoupled B-roll only (NO logo attachment, NO embedded text)",
        "estimated_credits_cr": 3950.0,
        "post_chain_tier1": [
          "REPAIR_LOUDNORM_2PASS (-16.0 LUFS / -1.5 dBTP)",
          "REPAIR_CANONICAL_ENDCARD (official vita_roast_logo.png + 'ORDER NOW · VITAROAST.VN' in 9:16 safe zone)"
        ],
        "trigger_defect_codes": [
          "L2_CAUSAL_PHYSICS_FAIL"
        ],
        "critic_diagnosis_evidence": [
          "[2.9s–4.9s] L2_CAUSAL_PHYSICS_FAIL: Sau khi dâng ~71% chiều cao ly trong 1.6s đầu (1.000s-2.625s), mực cà phê gần như chững lại ở ~85-90% suốt 2 giây tiếp theo dù dòng rót vẫn dày liên tục; 3 viên đá đứng im hoàn toàn không nổi lên."
        ],
        "targeted_prompt": "5-second 9:16 vertical photorealistic iced cold brew B-roll ONLY (NO logo, NO text, NO end-card, NO watermarks). Brand tone: warm sunlit café table, clear tall ribbed glass filled with solid clear ice cubes, dark amber cold brew carafe, subtle Forest Pine (#1B3B2B) linen napkin and Roasted Amber (#D9822B) reflections. STRICT LIQUID MASS & ICE PHYSICS: 0.0s–0.8s: Tall glass holds solid ice cubes resting naturally on the bottom with ~20% amber cold brew already settled. 0.9s–4.2s: A slow, thin, continuous stream of cold brew pours smoothly into the glass; the liquid meniscus RISES PROPORTIONALLY and steadily from 20% to 70% height in exact lockstep with the incoming stream. Ice cubes bob gently upward with buoyancy — never freeze in mid-air, never clip through glass walls, never shrink/disappear. 4.2s–5.0s: Pour slows cleanly to a stop; liquid settles gently with realistic meniscus and light condensation droplets. Natural crisp ice clink and realistic gentle pouring liquid SFX. NEGATIVE CONSTRAINTS: NO disappearing liquid, NO mismatched pour-to-level volume, NO teleporting ice cubes, NO text or logos anywhere."
      },
      "trace": {
        "schema_version": "1.0.0",
        "case_id": "CASE07_B1_LIQUID",
        "brief_id": "B1",
        "generated_at": "2026-12-24T10:30:23+07:00",
        "total_runtime_sec": 33.25,
        "total_credits_cr": 3887.0,
        "final_status": "PASS_AUTO_REPAIRED",
        "final_clip_path": "iter2_final.mp4",
        "final_publish_ready_l0_l1_l2": true,
        "l2_reverification_present": false,
        "iterations": [
          {
            "iteration": 0,
            "timestamp": "2026-12-24T10:30:00+07:00",
            "clip_path": "iter0_input.mp4",
            "ffprobe": {
              "width": 720,
              "height": 1280,
              "fps": 24.0,
              "duration_sec": 5.0,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 48000
            },
            "detection": {
              "clip_id": "CASE07_B1_LIQUID_iter0",
              "brief_id": "B1",
              "clip_path": "iter0_input.mp4",
              "l0_status": "PASS",
              "l1_status": "PASS",
              "l2_status": "FAIL",
              "machine_decision": "Reject",
              "publish_ready": false,
              "blocking_codes": [
                "L2_CAUSAL_PHYSICS_FAIL"
              ],
              "warn_codes": [],
              "preflight_checks": [],
              "metrics_summary": {
                "width": 720,
                "height": 1280,
                "fps": 24.0,
                "duration_sec": 5.0,
                "aspect_ratio": "9:16",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -16.03,
                "true_peak_dbtp": -2.74,
                "loudness_range_lu": 1.3,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": false,
                "logo_detected": true,
                "logo_ncc_max": 0.7297,
                "logo_color_de2000": 1.41,
                "material_aware_de2000": 8.66,
                "off_brand_chroma_ratio": 0.0321,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [
                {
                  "t_start": 2.875,
                  "t_end": 4.875,
                  "defect_code": "L2_CAUSAL_PHYSICS_FAIL",
                  "observation_vi": "Sau khi dâng ~71% chiều cao ly trong 1.6s đầu (1.000s-2.625s), mực cà phê gần như chững lại ở ~85-90% suốt 2 giây tiếp theo dù dòng rót vẫn dày liên tục; 3 viên đá đứng im hoàn toàn không nổi lên."
                }
              ],
              "l2_summary_vi": "Cần chỉnh sửa (Fix): phần quay lõi từ 0.750s-2.800s cùng âm thanh, CTA và tông màu rất tốt nhưng cần cắt bớt đoạn đuôi mực nước bị khựng/đá đứng im (2.875s-4.875s), đồng thời thu nhỏ và dời logo lên khỏi miệng ly để không che hành động rót và tránh sát biên phải 18%."
            },
            "route_status": "TIER2_REGEN_REQUIRED",
            "planned_actions": [
              {
                "tier": 2,
                "action_id": "TARGETED_REGEN",
                "target_codes": [
                  "L2_CAUSAL_PHYSICS_FAIL"
                ],
                "cost_estimate_cr": 3950.0,
                "description_vi": "Lỗi vật lý nhân-quả / va chạm 3D / AI slop không thể vá bằng hậu kỳ -> sinh lại B-roll tách riêng bằng Seedance 2.5 Flash (720p) kèm ràng buộc nhân-quả rồi ghép Sandbox Tier 1.",
                "params": {
                  "brief_id": "B1",
                  "aspect_ratio": "9:16",
                  "recommended_model": "Seedance 2.5 Flash",
                  "recommended_resolution": "720p",
                  "recommended_duration_sec": 5,
                  "mode": "Decoupled B-roll only (NO logo attachment, NO embedded text)",
                  "estimated_credits_cr": 3950.0,
                  "post_chain_tier1": [
                    "REPAIR_LOUDNORM_2PASS (-16.0 LUFS / -1.5 dBTP)",
                    "REPAIR_CANONICAL_ENDCARD (official vita_roast_logo.png + 'ORDER NOW · VITAROAST.VN' in 9:16 safe zone)"
                  ],
                  "trigger_defect_codes": [
                    "L2_CAUSAL_PHYSICS_FAIL"
                  ],
                  "critic_diagnosis_evidence": [
                    "[2.9s–4.9s] L2_CAUSAL_PHYSICS_FAIL: Sau khi dâng ~71% chiều cao ly trong 1.6s đầu (1.000s-2.625s), mực cà phê gần như chững lại ở ~85-90% suốt 2 giây tiếp theo dù dòng rót vẫn dày liên tục; 3 viên đá đứng im hoàn toàn không nổi lên."
                  ],
                  "targeted_prompt": "5-second 9:16 vertical photorealistic iced cold brew B-roll ONLY (NO logo, NO text, NO end-card, NO watermarks). Brand tone: warm sunlit café table, clear tall ribbed glass filled with solid clear ice cubes, dark amber cold brew carafe, subtle Forest Pine (#1B3B2B) linen napkin and Roasted Amber (#D9822B) reflections. STRICT LIQUID MASS & ICE PHYSICS: 0.0s–0.8s: Tall glass holds solid ice cubes resting naturally on the bottom with ~20% amber cold brew already settled. 0.9s–4.2s: A slow, thin, continuous stream of cold brew pours smoothly into the glass; the liquid meniscus RISES PROPORTIONALLY and steadily from 20% to 70% height in exact lockstep with the incoming stream. Ice cubes bob gently upward with buoyancy — never freeze in mid-air, never clip through glass walls, never shrink/disappear. 4.2s–5.0s: Pour slows cleanly to a stop; liquid settles gently with realistic meniscus and light condensation droplets. Natural crisp ice clink and realistic gentle pouring liquid SFX. NEGATIVE CONSTRAINTS: NO disappearing liquid, NO mismatched pour-to-level volume, NO teleporting ice cubes, NO text or logos anywhere."
                }
              }
            ],
            "executed_ops": [],
            "credits_cr": 0.0
          },
          {
            "iteration": 1,
            "timestamp": "2026-12-24T10:30:23+07:00",
            "clip_path": "iter1_regen_raw.mp4",
            "ffprobe": {
              "width": 720,
              "height": 1280,
              "fps": 24.0,
              "duration_sec": 5.0417,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 32000
            },
            "executed_ops": [
              {
                "action_id": "TARGETED_REGEN",
                "tier": 2,
                "model": "Seedance 2.5 Flash"
              }
            ],
            "detection": {
              "clip_id": "CASE07_B1_LIQUID_iter1raw",
              "brief_id": "B1",
              "clip_path": "iter1_regen_raw.mp4",
              "l0_status": "FAIL",
              "l1_status": "WARN",
              "l2_status": "NOT_RUN",
              "machine_decision": "Fix",
              "publish_ready": false,
              "blocking_codes": [
                "L0_LUFS_FAIL"
              ],
              "warn_codes": [
                "L1_LOGO_UNVERIFIED_OR_MODIFIED"
              ],
              "preflight_checks": [],
              "metrics_summary": {
                "width": 720,
                "height": 1280,
                "fps": 24.0,
                "duration_sec": 5.042,
                "aspect_ratio": "9:16",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -42.75,
                "true_peak_dbtp": -18.52,
                "loudness_range_lu": 2.5,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": false,
                "logo_detected": false,
                "logo_ncc_max": 0.5771,
                "logo_color_de2000": 26.92,
                "material_aware_de2000": 11.11,
                "off_brand_chroma_ratio": 0.0533,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [],
              "l2_summary_vi": null
            },
            "credits_cr": 3887.0
          },
          {
            "iteration": 2,
            "timestamp": "2026-12-24T10:30:23+07:00",
            "clip_path": "iter2_final.mp4",
            "ffprobe": {
              "width": 720,
              "height": 1280,
              "fps": 24.0,
              "duration_sec": 5.0833,
              "video_codec": "h264",
              "pix_fmt": "yuv420p",
              "has_audio": true,
              "audio_codec": "aac",
              "sample_rate": 48000
            },
            "executed_ops": [
              {
                "action_id": "PREFLIGHT_PAD_LOGO",
                "tier": 0,
                "result": {
                  "changed": true,
                  "orig_size": [
                    1024,
                    384
                  ],
                  "orig_ratio": 2.6667,
                  "new_size": [
                    1024,
                    448
                  ],
                  "new_ratio": 2.2857,
                  "out_path": "vita_roast_logo_padded_2_3.png"
                }
              },
              {
                "action_id": "REPAIR_CANONICAL_ENDCARD",
                "tier": 1,
                "result": {
                  "op": "REPAIR_CANONICAL_ENDCARD",
                  "transition": "dip_to_oat_cream",
                  "dip_color": "#FAF5EC",
                  "dip_out_sec": 0.12,
                  "dip_in_sec": 0.12,
                  "dip_out_start_sec": 3.43,
                  "broll_end_sec": 3.55,
                  "card_start_sec": 3.592,
                  "solid_hold_sec": 0.042,
                  "fade_sec": 0.12,
                  "total_duration_sec": 5.042,
                  "resolution": "720x1280",
                  "fps": 24.0,
                  "endcard": {
                    "endcard_png": "endcard.png",
                    "safe_box_px": [
                      64,
                      200,
                      569,
                      977
                    ],
                    "logo_bbox_px": [
                      135,
                      442,
                      498,
                      601
                    ],
                    "cta_pill_bbox_px": [
                      79,
                      682,
                      554,
                      734
                    ],
                    "cta_text": "ORDER NOW · VITAROAST.VN",
                    "font_size_px": 28
                  }
                }
              },
              {
                "action_id": "REPAIR_LOUDNORM_2PASS",
                "tier": 1,
                "result": {
                  "op": "REPAIR_LOUDNORM_2PASS",
                  "measured_input_i": "-42.70",
                  "measured_input_tp": "-18.53",
                  "target_lufs": -16.0,
                  "target_tp": -1.5
                }
              }
            ],
            "repair_runtime_sec": 1.102,
            "detection": {
              "clip_id": "CASE07_B1_LIQUID_iter2",
              "brief_id": "B1",
              "clip_path": "iter2_final.mp4",
              "l0_status": "WARN",
              "l1_status": "PASS",
              "l2_status": "NOT_RUN",
              "machine_decision": "Ship",
              "publish_ready": true,
              "blocking_codes": [],
              "warn_codes": [
                "L0_TRUE_PEAK_WARN"
              ],
              "preflight_checks": [
                {
                  "asset_path": "vita_roast_logo_padded_2_3.png",
                  "exists": true,
                  "width": 1024,
                  "height": 448,
                  "aspect_ratio": 2.2857,
                  "max_ratio": 2.5,
                  "ok": true,
                  "defect_code": null,
                  "detail_vi": "vita_roast_logo_padded_2_3.png: 1024×448 (tỷ lệ 2.29:1 <= 2.5:1, hợp lệ)"
                }
              ],
              "metrics_summary": {
                "width": 720,
                "height": 1280,
                "fps": 24.0,
                "duration_sec": 5.083,
                "aspect_ratio": "9:16",
                "video_codec": "h264",
                "has_audio_stream": true,
                "integrated_lufs": -17.48,
                "true_peak_dbtp": -0.86,
                "loudness_range_lu": 2.0,
                "audio_noise_bed_flag": null,
                "hud_overlay_px": 0,
                "hud_overlay_ratio": 0.0,
                "logo_in_hud": false,
                "logo_detected": true,
                "logo_ncc_max": 0.6249,
                "logo_color_de2000": 1.79,
                "material_aware_de2000": 8.51,
                "off_brand_chroma_ratio": 0.032,
                "watermark_detected": null,
                "max_mid_freeze_sec": null
              },
              "l2_evidence": [],
              "l2_summary_vi": null
            },
            "route_status": "PASS_CLEAN",
            "planned_actions": [],
            "credits_cr": 0.0
          }
        ]
      }
    }
  ]
};

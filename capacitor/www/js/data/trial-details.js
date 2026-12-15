/* Deeper detail and source notes, keyed by trial id. Loaded when a Trial snapshot for one of these cards opens. */
window.ANTICOAG_TRIAL_DETAILS = {
  "re-ly": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 71.4, 71.5 and 71.6 years (110 mg, 150 mg, warfarin).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Women",
          "value": "The paper reports 63.6% men overall, so about 36.4% were women.",
          "src": [
            "A2",
            "A4"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "Below 50 mL/min: 3,505 patients; 50–79: 8,766; 80 or above: 5,826 (subgroup counts). CrCl below 30 was excluded.",
          "src": [
            "S1",
            "D1"
          ]
        },
        {
          "label": "Stroke risk",
          "value": "Mean CHADS2 2.1, 2.2 and 2.1; CHADS2 3–6 in 32.7%, 32.6% and 32.1%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Prior stroke or TIA",
          "value": "19.9%, 20.3% and 19.8%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Aspirin at baseline",
          "value": "40.0%, 38.7% and 40.6%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "VKA-naive",
          "value": "Long-term VKA use (lifetime 61 days or more) was 50.1%, 50.2% and 48.6%, so about half were VKA-naive by the trial definition.",
          "src": [
            "A1",
            "A3"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "Dabigatran 110 mg",
            "Dabigatran 150 mg",
            "Warfarin"
          ],
          "unit": "% per year",
          "comparisons": [
            "110 mg vs warfarin",
            "150 mg vs warfarin"
          ],
          "rows": [
            {
              "label": "Ischemic or unspecified stroke",
              "values": [
                "1.34",
                "0.92",
                "1.20"
              ],
              "effects": [
                "RR 1.11 (95% CI 0.89–1.40); P=0.35",
                "RR 0.76 (95% CI 0.60–0.98); P=0.03"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Hemorrhagic stroke",
              "values": [
                "0.12",
                "0.10",
                "0.38"
              ],
              "effects": [
                "RR 0.31 (95% CI 0.17–0.56); P<0.001",
                "RR 0.26 (95% CI 0.14–0.49); P<0.001"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Intracranial bleeding",
              "values": [
                "0.23",
                "0.30",
                "0.74"
              ],
              "effects": [
                "RR 0.31 (95% CI 0.20–0.47); P<0.001",
                "RR 0.40 (95% CI 0.27–0.60); P<0.001"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Major GI bleeding",
              "values": [
                "1.12",
                "1.51",
                "1.02"
              ],
              "effects": [
                "RR 1.10 (95% CI 0.86–1.41); P=0.43",
                "RR 1.50 (95% CI 1.19–1.89); P<0.001"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Myocardial infarction",
              "values": [
                "0.72",
                "0.74",
                "0.53"
              ],
              "effects": [
                "RR 1.35 (95% CI 0.98–1.87); P=0.07",
                "RR 1.38 (95% CI 1.00–1.91); P=0.048"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Death from any cause",
              "values": [
                "3.75",
                "3.64",
                "4.13"
              ],
              "effects": [
                "RR 0.91 (95% CI 0.80–1.03); P=0.13",
                "RR 0.88 (95% CI 0.77–1.00); P=0.051"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Net clinical benefit outcome",
              "values": [
                "7.09",
                "6.91",
                "7.64"
              ],
              "effects": [
                "RR 0.92 (95% CI 0.84–1.02); P=0.10",
                "RR 0.91 (95% CI 0.82–1.00); P=0.04"
              ],
              "src": [
                "E2"
              ]
            }
          ],
          "note": "Net clinical benefit was stroke, systemic embolism, pulmonary embolism, myocardial infarction, death or major bleeding. All analyses were intention-to-treat. The current U.S. label (Table 11), which counts events identified after the 2009 database lock, reports stroke or systemic embolism of 1.54% (110 mg), 1.12% (150 mg) and 1.72% (warfarin) per year.",
          "noteSrc": [
            "E2",
            "C3",
            "U1"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Renal function",
          "text": "Stroke or systemic embolism with CrCl below 50 mL/min: 2.15 (110 mg), 1.52 (150 mg) and 2.78 (warfarin) %/yr. Interaction P=0.60 (110 mg) and P=0.54 (150 mg).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Weight",
          "text": "Below 50 kg (376 patients): 2.58, 2.24 and 5.04 %/yr. Interaction P=0.48 and P=0.42.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Prior VKA use",
          "text": "Without long-term VKA use: 1.57, 1.07 and 1.67 %/yr; with it: 1.49, 1.15 and 1.70 %/yr. Interaction P=0.72 and P=0.81.",
          "src": [
            "S1"
          ]
        }
      ],
      "nnt": [
        {
          "label": "150 mg vs warfarin, stroke or systemic embolism",
          "value": "About 172 per year.",
          "src": [
            "N1"
          ]
        },
        {
          "label": "150 mg vs warfarin, intracranial bleeding",
          "value": "About 227 per year.",
          "src": [
            "N1"
          ]
        },
        {
          "label": "110 mg vs warfarin, major bleeding",
          "value": "About 154 per year.",
          "src": [
            "N1"
          ]
        },
        {
          "label": "150 mg vs warfarin, major GI bleeding (harm)",
          "value": "About 204 per year.",
          "src": [
            "N1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Fixed, blinded dabigatran 110 mg or 150 mg twice daily with no dose adjustment, against open-label warfarin (INR 2.0–3.0). CrCl below 30 mL/min was excluded. Aspirin below 100 mg per day was permitted; quinidine was prohibited by amendment 2 years after the trial started.",
          "src": [
            "D1",
            "D2"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The PRADAXA capsule label's NVAF row lists 150 mg twice daily for CrCl above 30 mL/min and 75 mg twice daily for CrCl 15 to 30, with no dosing for CrCl below 15 or dialysis. It also lists 75 mg twice daily for CrCl 30 to 50 with dronedarone or systemic ketoconazole. The 110 mg arm is not in the label's NVAF row, and 75 mg was not a RE-LY arm.",
          "src": [
            "L1",
            "D1"
          ]
        }
      ],
      "ttr": {
        "text": "Warfarin group mean time in therapeutic range 64% (Rosendaal method, excluding the first week and after stopping study drug).",
        "src": [
          "T1"
        ]
      },
      "conduct": [
        {
          "label": "Follow-up",
          "value": "Median 2.0 years; complete follow-up in 99.9%, 20 patients lost to follow-up.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Stopped study drug",
          "value": "At 1 year 14.5%, 15.5% and 10.2%; at 2 years 20.7%, 21.2% and 16.6% (higher with dabigatran, P<0.001).",
          "src": [
            "C1",
            "C2"
          ]
        },
        {
          "label": "Analysis population",
          "value": "Intention-to-treat for all analyses.",
          "src": [
            "C3"
          ]
        },
        {
          "label": "Noninferiority margin",
          "value": "Upper bound of the one-sided 97.5% CI for the relative risk below 1.46.",
          "src": [
            "C3"
          ]
        },
        {
          "label": "Blinding",
          "value": "Dabigatran doses blinded; warfarin open-label; outcome events adjudicated blind to assignment.",
          "src": [
            "C4"
          ]
        }
      ],
      "funding": {
        "text": "Boehringer Ingelheim. The Population Health Research Institute coordinated the trial and independently managed the database and primary analyses.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "The authors note open-label warfarin could have biased reporting or adjudication; blinded outcome adjudication was used to reduce this risk.",
          "src": [
            "L2"
          ]
        },
        {
          "text": "Myocardial infarction was more frequent with both doses in the 2009 report (0.72 and 0.74 vs 0.53 %/yr), and the authors call the explanation uncertain.",
          "src": [
            "L3",
            "E1"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.1143 (PDF p.5), Table 1 (110 mg / 150 mg / warfarin)",
        "quote": "Age 71.4±8.6 / 71.5±8.8 / 71.6±8.6. Male sex 3865/6015 (64.3) / 3840/6076 (63.2) / 3809/6022 (63.3). CHADS2 2.1±1.1 / 2.2±1.2 / 2.1±1.1; 3–6: (32.7) / (32.6) / (32.1). Previous stroke or TIA 1195/6015 (19.9) / 1233/6076 (20.3) / 1195/6022 (19.8). Aspirin 2404/6013 (40.0) / 2352/6075 (38.7) / 2442/6017 (40.6). Long-term VKA therapy 3011/6015 (50.1) / 3049/6076 (50.2) / 2929/6022 (48.6); long-term = lifetime VKA use of 61 or more days."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main p.1142 (PDF p.4), Results",
        "quote": "The mean age of the patients was 71 years, and 63.6% were men. Half the patients had received long-term therapy with vitamin K antagonists."
      },
      {
        "id": "A3",
        "doc": "main",
        "locus": "Main p.1142 (PDF p.4), Statistical Analysis",
        "quote": "patients who had not received long-term therapy with a vitamin K antagonist (i.e., had a total lifetime use of <61 days) and those who had (i.e., had a total lifetime use of ≥61 days)."
      },
      {
        "id": "A4",
        "doc": "arithmetic",
        "locus": "Derived from A2",
        "quote": "Men 63.6% (A2).",
        "arithmetic": "Women = 100 − 63.6 = 36.4%."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.1144 (PDF p.6), Table 2 (2009 paper; 110 mg / 150 mg / warfarin, %/yr; RR vs warfarin)",
        "quote": "Hemorrhagic 0.12 / 0.10 / 0.38; 0.31 (0.17–0.56) <0.001; 0.26 (0.14–0.49) <0.001. Ischemic or unspecified 1.34 / 0.92 / 1.20; 1.11 (0.89–1.40) 0.35; 0.76 (0.60–0.98) 0.03. Myocardial infarction 0.72 / 0.74 / 0.53; 1.35 (0.98–1.87) 0.07; 1.38 (1.00–1.91) 0.048. Death from any cause 3.75 / 3.64 / 4.13; 0.91 (0.80–1.03) 0.13; 0.88 (0.77–1.00) 0.051. Relative Risk (95% CI)."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.1146 (PDF p.8), Table 3 (2009 paper)",
        "quote": "Gastrointestinal 1.12 / 1.51 / 1.02; 1.10 (0.86–1.41) 0.43; 1.50 (1.19–1.89) <0.001. Intracranial bleeding 0.23 / 0.30 / 0.74; 0.31 (0.20–0.47) <0.001; 0.40 (0.27–0.60) <0.001. Net clinical benefit outcome 7.09 / 6.91 / 7.64; 0.92 (0.84–1.02) 0.10; 0.91 (0.82–1.00) 0.04. Major bleeding 2.71 / 3.11 / 3.36. Footnote: net clinical benefit = stroke, systemic embolism, pulmonary embolism, myocardial infarction, death, or major bleeding. 95% CI."
      },
      {
        "id": "U1",
        "doc": "label",
        "locus": "PRADAXA label (setid ba74e3cd-b06f-4145-b284-5fd6b84ff3c9, v48), Section 14.1, Table 11",
        "quote": "Patients (% per yr) with events 135 (1.12%) [150 mg] / 183 (1.54%) [110 mg] / 203 (1.72%) [warfarin]; HR vs warfarin 0.65 (0.52, 0.81) and 0.89 (0.73, 1.09).",
        "note": "Label Table 11 figures. The 2010 letter (PMID 21047252) printed its own revised table, which was not checked against the letter; it is not the source of these numbers."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main p.1149 (PDF p.11), Figure 2 (stroke or systemic embolism, % per yr: 110 mg / 150 mg / warfarin; P for interaction 110 mg, 150 mg)",
        "quote": "Long-term VKA No 9,123: 1.57 / 1.07 / 1.67; Yes 8,989: 1.49 / 1.15 / 1.70; P 0.72, 0.81. Weight <50 kg 376: 2.58 / 2.24 / 5.04; P 0.48, 0.42. Creatinine clearance <50 ml/min 3,505: 2.15 / 1.52 / 2.78; 50–79 ml/min 8,766; ≥80 ml/min 5,826; P 0.60, 0.54. No age subgroup in Figure 2."
      },
      {
        "id": "N1",
        "doc": "arithmetic",
        "locus": "Derived from Table 2 (p.1144) and Table 3 (p.1146) annual rates",
        "quote": "Stroke or SE 1.69 − 1.11 = 0.58 %/yr (150 mg). Intracranial bleeding 0.74 − 0.30 = 0.44 %/yr (150 mg). Major bleeding 3.36 − 2.71 = 0.65 %/yr (110 mg). Major GI bleeding 1.51 − 1.02 = 0.49 %/yr (150 mg, harm).",
        "arithmetic": "100/0.58 = 172.4 (about 172); 100/0.44 = 227.3 (about 227); 100/0.65 = 153.8 (about 154); 100/0.49 = 204.1 (about 204). Per year of treatment; assumes constant annual rates; median follow-up 2.0 years."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main p.1140 (PDF p.2), Study Participants and Procedures",
        "quote": "a creatinine clearance of less than 30 ml per minute [excluded] ... capsules containing either 110 mg or 150 mg of the drug, to be taken twice daily. Warfarin ... adjusted locally to an international normalized ratio (INR) of 2.0 to 3.0 ... Concomitant use of aspirin (at a dose of <100 mg per day) or other antiplatelet agents was permitted."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main p.1141 (PDF p.3), Procedures",
        "quote": "Quinidine use was permitted until 2 years after the trial started, when the protocol was amended to prohibit its use.",
        "note": "Fixed (blinded) dabigatran doses are also stated in the abstract, p.1139."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "PRADAXA capsules label (setid ba74e3cd-b06f-4145-b284-5fd6b84ff3c9, v48, effective 2025-06-25), Section 2.2",
        "quote": "Reduction in Risk of Stroke and Systemic Embolism in Non-valvular AF: CrCl > 30 mL/min: 150 mg twice daily; CrCl 15 to 30 mL/min: 75 mg twice daily; CrCl < 15 mL/min or on dialysis: Dosing recommendations cannot be provided; CrCl 30 to 50 mL/min with concomitant use of P-gp inhibitors: Reduce dosage to 75 mg twice daily if given with P-gp inhibitors dronedarone or systemic ketoconazole.",
        "note": "110 mg is not listed in the NVAF row."
      },
      {
        "id": "T1",
        "doc": "main",
        "locus": "Main p.1142 (PDF p.4), Results; method p.1140",
        "quote": "In the warfarin group, the mean percentage of the study period during which the INR was within the therapeutic range was 64%. Method of Rosendaal, excluding INRs from the first week and after discontinuation of the study drug."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.1142 (PDF p.4), Follow-up Data",
        "quote": "The median duration of the follow-up period was 2.0 years, and complete follow-up was achieved in 99.9% of patients, with 20 patients lost to follow-up. The rates of discontinuation ... were 14.5%, 15.5%, and 10.2%, respectively, at 1 year and 20.7%, 21.2%, and 16.6% at 2 years."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main p.1147 (PDF p.9), Table 4 footnote",
        "quote": "Rates of discontinuation at 1 and 2 years were higher with dabigatran than with warfarin (P<0.001)."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main p.1141 (PDF p.3), Statistical Analysis",
        "quote": "the upper bound of the one-sided 97.5% confidence interval for the relative risk ... needed to fall below 1.46 ... All analyses were based on the intention-to-treat principle."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main p.1139–1141 (PDF p.1–3), Abstract and Outcomes",
        "quote": "fixed doses of dabigatran — 110 mg or 150 mg twice daily — [in a blinded fashion] or, in an unblinded fashion, adjusted-dose warfarin ... Each primary and secondary outcome event was adjudicated by two independent investigators who were unaware of the treatment assignments."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.1140 (PDF p.2), Trial Design",
        "quote": "The study was funded by Boehringer Ingelheim and was coordinated by the Population Health Research Institute (Hamilton, ON, Canada), which independently managed the database and performed the primary data analyses."
      },
      {
        "id": "L2",
        "doc": "main",
        "locus": "Main p.1148 (PDF p.10), Discussion",
        "quote": "The use of open-label warfarin could have introduced a bias in the reporting or adjudication of events. This risk was reduced by the implementation of several validated procedures, including blinded evaluation of outcome events."
      },
      {
        "id": "L3",
        "doc": "main",
        "locus": "Main p.1148 (PDF p.10), Discussion",
        "quote": "The rate of myocardial infarction was higher with both doses of dabigatran than with warfarin ... The explanation for this finding is therefore uncertain."
      }
    ]
  },
  "rocket-af": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Median 73 years (IQR 65–78); a quarter were 78 or older.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Women",
          "value": "39.7%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "Median 67 mL/min (IQR 52–88 vs 52–86), Cockcroft–Gault.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Stroke risk",
          "value": "Mean CHADS2 3.48 vs 3.46; mean 3.5 and median 3.0 overall.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Prior stroke, systemic embolism or TIA",
          "value": "54.9% vs 54.6%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Previous aspirin use",
          "value": "36.3% vs 36.7%. During the trial, 34.9% vs 36.2% took aspirin with the study drug.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "VKA-naive",
          "value": "Previous VKA use was reported by 62.4%, so about 37.6% were VKA-naive.",
          "src": [
            "A2",
            "A3"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "Rivaroxaban",
            "Warfarin"
          ],
          "unit": "events per 100 patient-years",
          "comparisons": [
            "Rivaroxaban vs warfarin"
          ],
          "rows": [
            {
              "label": "Ischemic stroke",
              "values": [
                "1.34",
                "1.42"
              ],
              "effects": [
                "HR 0.94 (95% CI 0.75–1.17); P=0.581"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Hemorrhagic stroke",
              "values": [
                "0.26",
                "0.44"
              ],
              "effects": [
                "HR 0.59 (95% CI 0.37–0.93); P=0.024"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Intracranial hemorrhage",
              "values": [
                "0.5",
                "0.7"
              ],
              "effects": [
                "HR 0.67 (95% CI 0.47–0.93); P=0.02"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Major bleeding",
              "values": [
                "3.6",
                "3.4"
              ],
              "effects": [
                "HR 1.04 (95% CI 0.90–1.20); P=0.58"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Fatal bleeding",
              "values": [
                "0.2",
                "0.5"
              ],
              "effects": [
                "HR 0.50 (95% CI 0.31–0.79); P=0.003"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Myocardial infarction",
              "values": [
                "0.91",
                "1.12"
              ],
              "effects": [
                "HR 0.81 (95% CI 0.63–1.06); P=0.121"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Death from any cause, on treatment",
              "values": [
                "1.87",
                "2.21"
              ],
              "effects": [
                "HR 0.85 (95% CI 0.70–1.02); P=0.073"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Death from any cause, intention-to-treat",
              "values": [
                "4.5",
                "4.9"
              ],
              "effects": [
                "HR 0.92 (95% CI 0.82–1.03); P=0.15"
              ],
              "src": [
                "E4"
              ]
            }
          ],
          "note": "Efficacy rows are the as-treated safety population during treatment unless labeled. Bleeding rows are the safety population during treatment. No net clinical outcome was reported. Major GI bleeding (upper, lower and rectal) occurred in 224 of 7111 patients (3.15%) vs 154 of 7125 (2.16%) during treatment (P<0.001); the paper reports no per-100-patient-year rate or hazard ratio for it.",
          "noteSrc": [
            "E1",
            "E2",
            "E3",
            "E3b"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Age 75 or older",
          "text": "Stroke or systemic embolism 4.06% vs 5% of patients (HR 0.8; 95% CI 0.63–1.02). Interaction P=0.313.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Renal function",
          "text": "CrCl below 50 mL/min: 5.17% vs 5.89% (HR 0.88; 95% CI 0.65–1.19). Interaction P=0.900.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Weight 70 kg or less",
          "text": "HR 0.86 (95% CI 0.65–1.14). Interaction P=0.713.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Prior VKA use",
          "text": "HR 0.97 (95% CI 0.78–1.19) with prior VKA use and 0.76 (95% CI 0.59–0.98) without. Interaction P=0.160.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Center TTR",
          "text": "HR by quartile of center TTR: 0.70, 0.89, 0.89 and 0.74 (highest quartile 1.33 vs 1.80 per 100 patient-years). Interaction P=0.736.",
          "src": [
            "S2"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Hemorrhagic stroke",
          "value": "About 556 per year.",
          "src": [
            "N1"
          ]
        },
        {
          "label": "Major GI bleeding (harm)",
          "value": "About 101 over the on-treatment period (median exposure 590 days).",
          "src": [
            "N1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Rivaroxaban 20 mg once daily, or 15 mg once daily with CrCl 30 to 49 mL/min, against warfarin (target INR 2.0–3.0), double-blind with sham INRs.",
          "src": [
            "D1"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The XARELTO label lists 20 mg once daily with the evening meal for CrCl above 50 mL/min and 15 mg once daily for CrCl 50 or below, and notes CrCl below 30 was not studied. The label describes the ROCKET AF 15 mg group as CrCl 30 to 50; the NEJM paper says 30 to 49.",
          "src": [
            "L1",
            "D1"
          ]
        }
      ],
      "ttr": {
        "text": "Warfarin group INR 2.0–3.0 a mean 55% of the time (median 58%; IQR 43–71). The paper notes this was lower than other new-anticoagulant AF trials (64 to 68%).",
        "src": [
          "T1",
          "T2"
        ]
      },
      "conduct": [
        {
          "label": "Follow-up",
          "value": "Median follow-up 707 days (intention-to-treat); median treatment exposure 590 days.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Stopped study drug early",
          "value": "23.7% vs 22.2% stopped permanently before an end point and before the termination date.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Lost to follow-up",
          "value": "32 patients. 93 patients at one site were excluded from all efficacy analyses for Good Clinical Practice violations.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Analysis populations",
          "value": "Primary: per-protocol, as-treated. Superiority: safety population on treatment. Intention-to-treat tested for noninferiority and superiority.",
          "src": [
            "C2"
          ]
        },
        {
          "label": "Noninferiority margin",
          "value": "1.46 (one-sided alpha 0.025); 405 events prespecified.",
          "src": [
            "C2"
          ]
        },
        {
          "label": "End-of-study transition",
          "value": "More primary events in the first month after stopping blinded rivaroxaban than warfarin (22 vs 7; P=0.008); median time to therapeutic INR 13 vs 3 days.",
          "src": [
            "C3"
          ]
        }
      ],
      "funding": {
        "text": "Johnson & Johnson Pharmaceutical Research and Development and Bayer HealthCare. The Duke Clinical Research Institute coordinated the trial and ran the primary analyses independently of the sponsors.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "Warfarin TTR (mean 55%) was lower than in other new-anticoagulant AF trials (64 to 68%), though the treatment effect did not differ by center TTR quartile (interaction P=0.74).",
          "src": [
            "T2",
            "S3"
          ]
        },
        {
          "text": "Superiority was not shown in the intention-to-treat analysis (P=0.12), and more primary events occurred after the end-of-study switch from rivaroxaban to a VKA (22 vs 7; P=0.008).",
          "src": [
            "E5",
            "C3"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.886 (PDF p.4), Table 1 (intention-to-treat)",
        "quote": "Age median 73 / 73; IQR 65–78 / 65–78. Female sex 2831 (39.7) / 2832 (39.7). Previous medication use: Aspirin 2586 (36.3) / 2619 (36.7); Vitamin K antagonist 4443 (62.3) / 4461 (62.5). CHADS2 mean 3.48±0.94 / 3.46±0.95. Previous stroke, systemic embolism, or TIA 3916 (54.9) / 3895 (54.6). Creatinine clearance median 67 / 67; IQR 52–88 / 52–86 (Cockcroft–Gault)."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main p.886 (PDF p.4), Results text",
        "quote": "The median age was 73 years (a quarter of the patients were 78 years of age or older), and 39.7% of the patients were women ... The mean and median CHADS2 scores were 3.5 and 3.0, respectively ... Previous use of vitamin K antagonists was reported by 62.4% of patients. At some time during the study, 34.9% of patients in the rivaroxaban group and 36.2% of those in the warfarin group took aspirin concurrently with the assigned study drug."
      },
      {
        "id": "A3",
        "doc": "arithmetic",
        "locus": "Derived from A2",
        "quote": "Previous VKA use 62.4% (A2).",
        "arithmetic": "VKA-naive = 100 − 62.4 = 37.6%."
      },
      {
        "id": "E1",
        "doc": "supp",
        "locus": "Supplement printed p.17 (PDF p.18), Online Table 4 (safety on-treatment population; events per 100 patient-years)",
        "quote": "Hemorrhagic 0.26 / 0.44; 0.59 (0.37, 0.93); 0.024. Ischemic 1.34 / 1.42; 0.94 (0.75, 1.17); 0.581. Myocardial infarction 0.91 / 1.12; 0.81 (0.63, 1.06); 0.121. All-cause mortality 1.87 / 2.21; 0.85 (0.70, 1.02); 0.073. 95% CI; 100 Pt-Yr."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.890 (PDF p.8), Table 3 (safety population during treatment; no./100 patient-yr)",
        "quote": "Major bleeding Any 3.6 / 3.4; 1.04 (0.90–1.20); 0.58. Fatal bleeding 0.2 / 0.5; 0.50 (0.31–0.79); 0.003. Intracranial hemorrhage 0.5 / 0.7; 0.67 (0.47–0.93); 0.02. 95% CI; per 100 patient-yr."
      },
      {
        "id": "E3",
        "doc": "supp",
        "locus": "Supplement printed p.15 (PDF p.16), Online Table 2 (n (%) of patients; no per-100-patient-year rate)",
        "quote": "Gastrointestinal (upper, lower, and rectal) 224/7111 (3.15) / 154/7125 (2.16); Combined gastrointestinal bleed rate P<0.001."
      },
      {
        "id": "E3b",
        "doc": "main",
        "locus": "Main p.887 (PDF p.5), Results: Safety",
        "quote": "224 bleeding events (3.2%), as compared with 154 events in the warfarin group (2.2%, P<0.001)."
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main p.888 (PDF p.6), Results",
        "quote": "in the intention-to-treat analysis throughout the trial, there were 582 deaths in the rivaroxaban group and 632 deaths in the warfarin group (4.5% and 4.9% per year, respectively; hazard ratio, 0.92; 95% CI, 0.82 to 1.03; P = 0.15)."
      },
      {
        "id": "E5",
        "doc": "main",
        "locus": "Main p.887 (PDF p.5), Table 2 and text",
        "quote": "Intention-to-treat population 269, 2.1 / 306, 2.4; HR 0.88 (0.75–1.03); noninferiority <0.001; superiority 0.12.",
        "note": "The abstract and Results text print this CI as 0.74 to 1.03; Table 2 prints 0.75 to 1.03."
      },
      {
        "id": "S1",
        "doc": "supp",
        "locus": "Supplement printed p.21 (PDF p.22), Online Figure 3 (ITT to site notification; % of patients with event)",
        "quote": "Age ≥75: 125/3082 (4.06%) / 154/3082 (5%); HR 0.8 (0.63, 1.02); P-value for interaction 0.313. Weight ≤70 kg: 0.86 (0.65, 1.14); P 0.713. CrCl <50 mL/min: 77/1490 (5.17%) / 86/1459 (5.89%); 0.88 (0.65, 1.19); P 0.900. Prior VKA use Yes 0.97 (0.78, 1.19); No 0.76 (0.59, 0.98); P 0.160. 95% CI.",
        "note": "Image-only forest plot; values transcribed from a rendered crop of the PDF page."
      },
      {
        "id": "S2",
        "doc": "supp",
        "locus": "Supplement printed p.18 (PDF p.19), Online Table 5 (center TTR quartiles; per 100 patient-years)",
        "quote": "0.00–50.6%: HR 0.70 (0.48, 1.03); 50.7–58.5%: 0.89 (0.62, 1.29); 58.6–65.7%: 0.89 (0.62, 1.28); 65.7–100.0%: 1.33 / 1.80, 0.74 (0.49, 1.12). P value for interaction=0.736. 95% CI; 100 Pt-Yr."
      },
      {
        "id": "S3",
        "doc": "main",
        "locus": "Main p.888 (PDF p.6), Selected Subgroup Analyses",
        "quote": "the effect of rivaroxaban did not differ across quartiles of the duration of time that INR values were within the therapeutic range according to study center (P = 0.74 for interaction)."
      },
      {
        "id": "N1",
        "doc": "arithmetic",
        "locus": "Derived from Online Table 4 and Online Table 2; median exposure 590 days (main p.886)",
        "quote": "Hemorrhagic stroke 0.44 − 0.26 = 0.18 per 100 patient-years. Major GI bleeding 3.15 − 2.16 = 0.99% of patients over on-treatment follow-up; median exposure 590 days (p.886).",
        "arithmetic": "100/0.18 = 555.6 (about 556) per year; 100/0.99 = 101.0 (about 101) over the on-treatment period."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main p.884 (PDF p.2), Study Treatment",
        "quote": "fixed-dose rivaroxaban (20 mg daily or 15 mg daily in patients with a creatinine clearance of 30 to 49 ml per minute) or adjusted-dose warfarin (target international normalized ratio [INR], 2.0 to 3.0) ... sham values (for patients in the rivaroxaban group receiving placebo warfarin)."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "XARELTO label (setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Section 2.1 Table 1 and Section 14.1",
        "quote": "Reduction in Risk of Stroke in Nonvalvular Atrial Fibrillation: CrCl >50 mL/min 20 mg once daily, Take with evening meal; CrCl ≤50 mL/min 15 mg once daily, Take with evening meal. Patients with CrCl <30 mL/min were not studied. Section 14.1: XARELTO (at a dose of 20 mg once daily with the evening meal in patients with CrCl >50 mL/min and 15 mg once daily with the evening meal in patients with CrCl 30 to 50 mL/min)."
      },
      {
        "id": "T1",
        "doc": "main",
        "locus": "Main p.886 (PDF p.4), Results",
        "quote": "Among patients in the warfarin group, INR values were within the therapeutic range (2.0 to 3.0) a mean of 55% of the time (median, 58%; interquartile range, 43 to 71)."
      },
      {
        "id": "T2",
        "doc": "main",
        "locus": "Main p.889 (PDF p.7), Discussion",
        "quote": "the proportion of time in which the intensity of anticoagulation was in the therapeutic range (mean, 55%) ... was lower than in previous studies of other new anticoagulants in patients with atrial fibrillation (range, 64 to 68%)."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.886 (PDF p.4), Recruitment and Follow-up",
        "quote": "permanently stopped their assigned therapy before an end-point event and before the termination date were 23.7% in the rivaroxaban group and 22.2% in the warfarin group. The median duration of treatment exposure was 590 days; the median follow-up period was 707 days. Only 32 patients were lost to follow-up ... 93 patients (50 in the rivaroxaban group and 43 in the warfarin group) were excluded from all efficacy analyses before unblinding."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main p.885 (PDF p.3), Statistical Analysis",
        "quote": "The primary analysis was prespecified to be performed in the per-protocol population ... a minimum of 363 events would provide a power of 95% to calculate a noninferiority margin of 1.46 with a one-sided alpha level of 0.025. However, 405 events were selected ... superiority in the safety population during treatment ... Testing for noninferiority and superiority was also performed in the intention-to-treat population."
      },
      {
        "id": "C3",
        "doc": "supp",
        "locus": "Supplement printed p.13 (PDF p.14), Time to Events in Patients Off Treatment",
        "quote": "the median times to reach therapeutic INR were 13 days for those previously assigned to rivaroxaban versus 3 days for the warfarin group. Significantly more patients transitioning from rivaroxaban than from warfarin developed primary events during the first month after termination of randomized treatment (22 vs. 7; P=0.008)."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.884 (PDF p.2), Study Design and Oversight",
        "quote": "The study was supported by Johnson & Johnson Pharmaceutical Research and Development and Bayer HealthCare. The Duke Clinical Research Institute coordinated the trial, managed the database, and performed the primary analyses independently of the sponsors."
      }
    ]
  },
  "aristotle": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Median 70 years (IQR 63–76) in both groups; 31.2% vs 31.1% were 75 or older.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Women",
          "value": "35.3% overall.",
          "src": [
            "A2"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "Above 80 mL/min 41.2% vs 41.4%; above 50 to 80 41.9% vs 41.5%; above 30 to 50 15.0% vs 15.2%; 30 or below 1.5% vs 1.5%.",
          "src": [
            "A3"
          ]
        },
        {
          "label": "Stroke risk",
          "value": "Mean CHADS2 2.1 (SD 1.1); CHADS2 3 or higher in 30.2% of each group.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Prior stroke, TIA or systemic embolism",
          "value": "19.2% vs 19.7%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Aspirin at randomization",
          "value": "31.3% vs 30.5%.",
          "src": [
            "A3"
          ]
        },
        {
          "label": "VKA-naive",
          "value": "Prior VKA use for more than 30 consecutive days was 57.1% vs 57.2%, so 42.9% vs 42.8% were VKA-naive by the trial definition.",
          "src": [
            "A1",
            "A4"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "Apixaban",
            "Warfarin"
          ],
          "unit": "% per year",
          "comparisons": [
            "Apixaban vs warfarin"
          ],
          "rows": [
            {
              "label": "Ischemic or uncertain-type stroke",
              "values": [
                "0.97",
                "1.05"
              ],
              "effects": [
                "HR 0.92 (95% CI 0.74–1.13); P=0.42"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Hemorrhagic stroke",
              "values": [
                "0.24",
                "0.47"
              ],
              "effects": [
                "HR 0.51 (95% CI 0.35–0.75); P<0.001"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Intracranial bleeding",
              "values": [
                "0.33",
                "0.80"
              ],
              "effects": [
                "HR 0.42 (95% CI 0.30–0.58); P<0.001"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Major GI bleeding",
              "values": [
                "0.76",
                "0.86"
              ],
              "effects": [
                "HR 0.89 (95% CI 0.70–1.15); P=0.37"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Major or clinically relevant nonmajor bleeding",
              "values": [
                "4.07",
                "6.01"
              ],
              "effects": [
                "HR 0.68 (95% CI 0.61–0.75); P<0.001"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Myocardial infarction",
              "values": [
                "0.53",
                "0.61"
              ],
              "effects": [
                "HR 0.88 (95% CI 0.66–1.17); P=0.37"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Death from any cause",
              "values": [
                "3.52",
                "3.94"
              ],
              "effects": [
                "HR 0.89 (95% CI 0.80–0.99); P=0.047"
              ],
              "src": [
                "E1",
                "E3"
              ]
            },
            {
              "label": "Net clinical outcome: stroke, systemic embolism, major bleeding or death",
              "values": [
                "6.13",
                "7.20"
              ],
              "effects": [
                "HR 0.85 (95% CI 0.78–0.92); P<0.001"
              ],
              "src": [
                "E2"
              ]
            }
          ],
          "note": "Efficacy rows are intention-to-treat through the January 30, 2011 cutoff. Bleeding rows and the net clinical outcome use bleeding events from the first dose to 2 days after the last dose. Table 2 prints the death CI upper bound as 0.998.",
          "noteSrc": [
            "E1",
            "E2",
            "E3"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Age 75 or older",
          "text": "Stroke or systemic embolism 1.6 vs 2.2 %/yr (interaction P=0.12 across the age groups). Major bleeding 3.3 vs 5.2 %/yr (interaction P=0.64).",
          "src": [
            "S1",
            "S2"
          ]
        },
        {
          "label": "Moderate or severe renal impairment",
          "text": "Stroke or systemic embolism 2.1 vs 2.7 %/yr (interaction P=0.72). Major bleeding 3.2 vs 6.4 %/yr; the bleeding reduction was larger with worse renal function (interaction P=0.03).",
          "src": [
            "S1",
            "S2",
            "S3"
          ]
        },
        {
          "label": "Weight 60 kg or less",
          "text": "Stroke or systemic embolism 2.0 vs 3.2 %/yr (interaction P=0.26). Major bleeding 2.3 vs 4.3 %/yr (interaction P=0.22).",
          "src": [
            "S1",
            "S2"
          ]
        },
        {
          "label": "Prior VKA use",
          "text": "Stroke or systemic embolism 1.1 vs 1.5 %/yr with prior VKA use and 1.5 vs 1.8 %/yr without (interaction P=0.39).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "2.5 mg dose group (or matching placebo)",
          "text": "831 patients. Stroke or systemic embolism 1.7 vs 3.3 %/yr (interaction P=0.22). Major bleeding 3.3 vs 6.7 %/yr (interaction P=0.21).",
          "src": [
            "S1",
            "S2"
          ]
        },
        {
          "label": "Diabetes",
          "text": "Major bleeding 3.0 vs 3.1 %/yr with diabetes and 1.9 vs 3.1 %/yr without (interaction P=0.003).",
          "src": [
            "S2",
            "S3"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Paper's per-1000 estimate",
          "value": "Per 1000 patients treated for 1.8 years, apixaban instead of warfarin prevented 6 strokes, 15 major bleeds and 8 deaths (NNT about 167, 67 and 125 over 1.8 years).",
          "src": [
            "N1"
          ]
        },
        {
          "label": "Per year, from the annual rates",
          "value": "Stroke or systemic embolism: about 303 per year. Major bleeding: about 104 per year. Death: about 238 per year.",
          "src": [
            "N2"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Apixaban 5 mg twice daily, or 2.5 mg twice daily with two or more of: age 80 or older, weight 60 kg or less, serum creatinine 1.5 mg/dL or higher. 428 apixaban patients (4.7%) and 403 warfarin patients (4.4%) received the 2.5 mg dose or its placebo. Creatinine above 2.5 mg/dL or CrCl below 25 mL/min was excluded.",
          "src": [
            "D1",
            "D2",
            "D3"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The ELIQUIS label lists 5 mg twice daily for NVAF and 2.5 mg twice daily with at least 2 of the same three characteristics, so it matches the trial rule. The label notes that efficacy studies did not enroll patients with ESRD on dialysis.",
          "src": [
            "L1"
          ]
        }
      ],
      "ttr": {
        "text": "Warfarin group INR 2.0–3.0 for a median 66.0% and mean 62.2% of the time (Rosendaal method, excluding the first 7 days and interruptions).",
        "src": [
          "T1"
        ]
      },
      "conduct": [
        {
          "label": "Follow-up",
          "value": "Median 1.8 years.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Stopped study drug early",
          "value": "25.3% vs 27.5% (P=0.001).",
          "src": [
            "C2"
          ]
        },
        {
          "label": "Missing vital status",
          "value": "380 patients (2.1%): consent withdrawn 1.0% vs 1.2%, lost to follow-up 0.4% vs 0.4%.",
          "src": [
            "C2"
          ]
        },
        {
          "label": "Analysis populations",
          "value": "Efficacy: intention-to-treat. Bleeding: patients who took at least one dose, from first dose to 2 days after the last.",
          "src": [
            "C3"
          ]
        },
        {
          "label": "Noninferiority margin",
          "value": "Apixaban had to preserve at least 50% of warfarin's effect: upper 95% CI below 1.38 (and upper 99% CI below 1.44). Superiority was then tested in order for the primary outcome, major bleeding and death.",
          "src": [
            "C4",
            "C5"
          ]
        }
      ],
      "funding": {
        "text": "Bristol-Myers Squibb and Pfizer. Sponsor representatives sat on the steering committee, and primary analyses were run at Bristol-Myers Squibb and at the Duke Clinical Research Institute.",
        "src": [
          "F1",
          "F2"
        ]
      },
      "limitations": [
        {
          "text": "The paper notes the stroke benefit was mainly from fewer hemorrhagic strokes (4 per 1000 prevented vs 2 per 1000 for ischemic or unknown type); ischemic or uncertain-type stroke alone was not significantly lower (HR 0.92; 95% CI 0.74–1.13).",
          "src": [
            "N1",
            "E1"
          ]
        },
        {
          "text": "Creatinine above 2.5 mg/dL or CrCl below 25 mL/min was excluded, and only 1.5% of each group had CrCl of 30 mL/min or less.",
          "src": [
            "D3",
            "A3"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.984 (PDF p.4), Table 1",
        "quote": "Age median 70 / 70; IQR 63–76 / 63–76. Prior use of VKA for >30 consecutive days 5208 (57.1) / 5193 (57.2). Age ≥75 yr 2850 (31.2) / 2828 (31.1). Prior stroke, TIA, or systemic embolism 1748 (19.2) / 1790 (19.7). CHADS2 mean 2.1±1.1 / 2.1±1.1; ≥3: 2758 (30.2) / 2744 (30.2)."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main p.986 (PDF p.6), Results: Patients and Follow-up",
        "quote": "The median age was 70 years; 35.3% of the patients were women, and the mean CHADS2 score was 2.1."
      },
      {
        "id": "A3",
        "doc": "main",
        "locus": "Main p.985 (PDF p.5), Table 1 (continued)",
        "quote": "Aspirin 2859 (31.3) / 2773 (30.5). Renal function, creatinine clearance: Normal, >80 ml/min 3761 (41.2) / 3757 (41.4); Mild impairment, >50 to 80 ml/min 3817 (41.9) / 3770 (41.5); Moderate (>30 to 50 ml/min) 1365 (15.0) / 1382 (15.2); Severe (≤30 ml/min) 137 (1.5) / 133 (1.5)."
      },
      {
        "id": "A4",
        "doc": "arithmetic",
        "locus": "Derived from A1 (Table 1, p.984); definition Main p.982 (PDF p.2)",
        "quote": "Prior long-term warfarin or other VKA 57.1% (apixaban) / 57.2% (warfarin). Patients were classified as not having received warfarin previously if they had used a VKA for no more than 30 consecutive days.",
        "arithmetic": "VKA-naive = 100 − 57.1 = 42.9% (apixaban); 100 − 57.2 = 42.8% (warfarin)."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.985 (PDF p.5), Table 2 (ITT, events through January 30, 2011)",
        "quote": "Ischemic or uncertain type of stroke 162, 0.97 / 175, 1.05; HR 0.92 (0.74–1.13); P 0.42. Hemorrhagic stroke 40, 0.24 / 78, 0.47; 0.51 (0.35–0.75); <0.001. Death from any cause 603, 3.52 / 669, 3.94; 0.89 (0.80–0.998); 0.047. Myocardial infarction 90, 0.53 / 102, 0.61; 0.88 (0.66–1.17); 0.37. Rates %/yr; 95% CI."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.987 (PDF p.7), Table 3",
        "quote": "Intracranial 52, 0.33 / 122, 0.80; HR 0.42 (0.30–0.58); <0.001. Gastrointestinal 105, 0.76 / 119, 0.86; 0.89 (0.70–1.15); 0.37. Major or clinically relevant nonmajor bleeding 613, 4.07 / 877, 6.01; 0.68 (0.61–0.75); <0.001. Stroke, systemic embolism, major bleeding, or death from any cause 1009, 6.13 / 1168, 7.20; 0.85 (0.78–0.92); <0.001. Footnote: bleeding from first dose through 2 days after last dose; 95% CI."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main p.987 (PDF p.7), Key Secondary Outcomes text",
        "quote": "3.52% per year vs. 3.94% per year; hazard ratio, 0.89; 95% CI, 0.80 to 0.99; P = 0.047."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main p.988 (PDF p.8), Figure 2A (stroke or systemic embolism, %/yr)",
        "quote": "Prior VKA Yes 102 (1.1) / 138 (1.5); No 110 (1.5) / 127 (1.8); P interaction 0.39. Age ≥75 yr 79 (1.6) / 109 (2.2); P 0.12. Weight ≤60 kg 34 (2.0) / 52 (3.2); P 0.26. Renal impairment severe or moderate 54 (2.1) / 69 (2.7); P 0.72. Apixaban dose 2.5 mg twice daily or placebo n=831, 12 (1.7) / 22 (3.3); P 0.22. Age: <65 yr; 65 to <75 yr; ≥75 yr."
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main p.989 (PDF p.9), Figure 2B (major bleeding, %/yr)",
        "quote": "Age ≥75 yr 151 (3.3) / 224 (5.2); P interaction 0.64. Weight ≤60 kg 36 (2.3) / 62 (4.3); P 0.22. Diabetes Yes 112 (3.0) / 114 (3.1); No 215 (1.9) / 348 (3.1); P 0.003. Renal severe or moderate 73 (3.2) / 142 (6.4); P 0.03. 2.5 mg twice daily or placebo 20 (3.3) / 37 (6.7); P 0.21."
      },
      {
        "id": "S3",
        "doc": "main",
        "locus": "Main p.990 (PDF p.10), Subgroups text",
        "quote": "With respect to major bleeding, the only baseline characteristics for which the interaction was significant were diabetes status and renal function, with a greater reduction in bleeding among patients who did not have diabetes (P = 0.003 for interaction) and among patients with moderate or severe renal impairment (P = 0.03 for interaction)."
      },
      {
        "id": "N1",
        "doc": "main",
        "locus": "Main p.990 (PDF p.10), Discussion",
        "quote": "For every 1000 patients treated for 1.8 years, apixaban, as compared with warfarin, prevented a stroke in 6 patients, major bleeding in 15 patients, and death in 8 patients. The predominant effect on stroke prevention was on hemorrhagic stroke, with prevention of a hemorrhagic stroke in 4 patients per 1000 and prevention of an ischemic or unknown type of stroke in 2 patients per 1000.",
        "arithmetic": "NNT over 1.8 years = 1000/6 = 166.7 (about 167); 1000/15 = 66.7 (about 67); 1000/8 = 125."
      },
      {
        "id": "N2",
        "doc": "arithmetic",
        "locus": "Derived from Table 2 and Table 3 annual rates (Main p.985 and p.987)",
        "quote": "Stroke or SE 1.60 − 1.27 = 0.33 %/yr; major bleeding 3.09 − 2.13 = 0.96 %/yr; death 3.94 − 3.52 = 0.42 %/yr.",
        "arithmetic": "NNT per year = 100/0.33 = 303; 100/0.96 = 104.2 (about 104); 100/0.42 = 238.1 (about 238). Assumes a constant annual rate; per year of treatment, not over the whole trial."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main p.983 (PDF p.3), Randomization and Study Drugs",
        "quote": "apixaban given in 5-mg doses; 2.5-mg doses were used in a subset of patients with two or more of the following criteria: an age of at least 80 years, a body weight of no more than 60 kg, or a serum creatinine level of 1.5 mg per deciliter (133 µmol per liter) or more."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main p.986 (PDF p.6), Results",
        "quote": "A reduced dose of apixaban (2.5 mg twice daily) or placebo was administered in 428 patients in the apixaban group (4.7%) and 403 in the warfarin group (4.4%)."
      },
      {
        "id": "D3",
        "doc": "main",
        "locus": "Main p.982 (PDF p.2), Study Population",
        "quote": "severe renal insufficiency (serum creatinine level of >2.5 mg per deciliter [221 µmol per liter] or calculated creatinine clearance of <25 ml per minute)."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Highlights (Dosage and Administration, 2.1) and Section 8.6",
        "quote": "NVAF: The recommended dose is 5 mg orally twice daily. In patients with at least 2 of the following characteristics: age greater than or equal to 80 years, body weight less than or equal to 60 kg, or serum creatinine greater than or equal to 1.5 mg/dL, the recommended dose is 2.5 mg orally twice daily. Section 8.6: Clinical efficacy and safety studies with ELIQUIS did not enroll patients with end-stage renal disease (ESRD) on dialysis."
      },
      {
        "id": "T1",
        "doc": "main",
        "locus": "Main p.986 (PDF p.6), Results; method p.983",
        "quote": "Patients in the warfarin group had an INR in the therapeutic range (2.0 to 3.0) for a median of 66.0% of the time and a mean of 62.2% of the time, after the exclusion of INR values during the first 7 days after randomization and during study-drug interruptions.",
        "note": "Rosendaal method is named in Statistical Analysis, p.983."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.981 (PDF p.1), Abstract",
        "quote": "The median duration of follow-up was 1.8 years."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main p.986 (PDF p.6), Results",
        "quote": "discontinued a study drug before the end of the study: 25.3% of the patients in the apixaban group ... versus 27.5% of patients in the warfarin group (P = 0.001). Data on vital status at the end of the trial were missing for 380 patients (2.1%) ... withdrawal of consent ... 92 patients in the apixaban group (1.0%) and 107 patients in the warfarin group (1.2%) ... loss to follow-up ... 35 patients in the apixaban group (0.4%) and 34 in the warfarin group (0.4%)."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main p.984 (PDF p.4), Statistical Analysis",
        "quote": "The primary and secondary efficacy analyses included all patients who underwent randomization (intention-to-treat population) ... The analyses of bleeding events included all patients who received at least one dose of a study drug and included all events from the time the first dose of a study drug was received until 2 days after the last dose was received."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main p.983 (PDF p.3), Statistical Analysis",
        "quote": "apixaban preserve at least 50% of the relative reduction ... upper boundary of the 99% confidence interval for the relative risk would be less than 1.44 and that the upper boundary of the 95% confidence interval for the relative risk would be less than 1.38."
      },
      {
        "id": "C5",
        "doc": "main",
        "locus": "Main p.982 (PDF p.2), Trial Design",
        "quote": "prespecified hierarchical sequential testing was performed first on the primary outcome for noninferiority, then on the primary outcome for superiority, then on major bleeding, and finally on death from any cause."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.991 (PDF p.11) and Abstract p.981",
        "quote": "Supported by Bristol-Myers Squibb and Pfizer. (Funded by Bristol-Myers Squibb and Pfizer.)"
      },
      {
        "id": "F2",
        "doc": "main",
        "locus": "Main p.982 (PDF p.2), Study Oversight",
        "quote": "steering committee that included academic investigators and representatives of the sponsors (Bristol-Myers Squibb and Pfizer) ... The primary analyses were performed both at Bristol-Myers Squibb and at the Duke Clinical Research Institute."
      }
    ]
  },
  "averroes": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 70 vs 70 years.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Men",
          "value": "59% vs 58%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "CHADS2 score",
          "value": "Mean 2.0 vs 2.1; score 0 or 1 in 36% vs 37%, 3 or more in 27% vs 29%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Prior stroke or TIA",
          "value": "14% vs 13%; heart failure 40% vs 38%; treated hypertension 86% vs 87%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Earlier VKA use",
          "value": "40% (2216 of 5599) had used a VKA and stopped; 15% had taken one in the 30 days before screening and three quarters had taken aspirin.",
          "src": [
            "A3"
          ]
        },
        {
          "label": "Why VKA was unsuitable",
          "value": "INR monitoring not possible or unlikely at the required intervals 43%; patient refusal 37% (the only reason in 15%); CHADS2 score of 1 21%; more than one reason in about half.",
          "src": [
            "A3",
            "A4"
          ]
        },
        {
          "label": "Renal function",
          "value": "Estimated GFR below 50 mL/min in 1198 patients; creatinine above 2.5 mg/dL or CrCl below 25 mL/min was an exclusion.",
          "src": [
            "S1",
            "A2"
          ]
        },
        {
          "label": "Region",
          "value": "North America 15% vs 14%; Western Europe 22% vs 23%; Eastern Europe 23% vs 22%; Latin America 21% vs 21%.",
          "src": [
            "A1"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "Apixaban",
            "Aspirin"
          ],
          "unit": "no. of patients with first event (%/yr)",
          "comparisons": [
            "Apixaban vs aspirin"
          ],
          "rows": [
            {
              "label": "Stroke or systemic embolism (primary)",
              "values": [
                "51 (1.6)",
                "113 (3.7)"
              ],
              "effects": [
                "HR 0.45 (95% CI 0.32–0.62); P<0.001"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Ischemic stroke",
              "values": [
                "35 (1.1)",
                "93 (3.0)"
              ],
              "effects": [
                "HR 0.37 (95% CI 0.25–0.55); P<0.001"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Hemorrhagic stroke",
              "values": [
                "6 (0.2)",
                "9 (0.3)"
              ],
              "effects": [
                "HR 0.67 (95% CI 0.24–1.88); P=0.45"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Disabling or fatal stroke",
              "values": [
                "31 (1.0)",
                "72 (2.3)"
              ],
              "effects": [
                "HR 0.43 (95% CI 0.28–0.65); P<0.001"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Death from any cause",
              "values": [
                "111 (3.5)",
                "140 (4.4)"
              ],
              "effects": [
                "HR 0.79 (95% CI 0.62–1.02); P=0.07"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Hospitalization for cardiovascular cause",
              "values": [
                "367 (12.6)",
                "455 (15.9)"
              ],
              "effects": [
                "HR 0.79 (95% CI 0.69–0.91); P<0.001"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major bleeding (primary safety)",
              "values": [
                "44 (1.4)",
                "39 (1.2)"
              ],
              "effects": [
                "HR 1.13 (95% CI 0.74–1.75); P=0.57"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Intracranial bleeding",
              "values": [
                "11 (0.4)",
                "13 (0.4)"
              ],
              "effects": [
                "HR 0.85 (95% CI 0.38–1.90); P=0.69"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Clinically relevant nonmajor bleeding",
              "values": [
                "96 (3.1)",
                "84 (2.7)"
              ],
              "effects": [
                "HR 1.15 (95% CI 0.86–1.54); P=0.35"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Net composite: stroke, embolism, MI, vascular death or major bleeding",
              "values": [
                "163 (5.3)",
                "220 (7.2)"
              ],
              "effects": [
                "HR 0.74 (95% CI 0.60–0.90); P=0.003"
              ],
              "src": [
                "E1"
              ]
            }
          ],
          "note": "Intention-to-treat; events through May 28, 2010, when the trial was stopped (mean follow-up 1.1 years). Rates are per 100 patient-years. On treatment (up to 2 days after stopping), major bleeding was 45 (1.4%/yr) vs 29 (0.9%/yr), HR 1.54 (95% CI 0.96–2.45); P=0.07.",
          "noteSrc": [
            "E1",
            "E2",
            "C2"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Prior stroke or TIA",
          "value": "764 patients: 2.5%/yr vs 8.3%/yr (absolute reduction 5.8 percentage points per year; interaction P=0.18).",
          "src": [
            "S2",
            "S1"
          ]
        },
        {
          "label": "Age 75 or older",
          "value": "1897 patients: 20 (2.0%/yr) vs 66 (6.1%/yr) with aspirin; major bleeding 26 (2.6%/yr) vs 24 (2.2%/yr).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Estimated GFR below 50 mL/min",
          "value": "1198 patients: 16 (2.5%/yr) vs 36 (5.8%/yr); major bleeding 20 (3.2%/yr) vs 16 (2.5%/yr).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Previous VKA use",
          "value": "2216 patients: 17 (1.4%/yr) vs 52 (4.2%/yr) (interaction P=0.13). The paper reports no significant interactions across subgroups.",
          "src": [
            "S1",
            "S2"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Paper's estimate",
          "value": "Per 1000 patients treated for 1 year with apixaban instead of aspirin: 21 fewer strokes or systemic emboli, 9 fewer deaths and 33 fewer cardiovascular hospitalizations, at the cost of 2 more major bleeds.",
          "src": [
            "N1"
          ]
        },
        {
          "label": "From Table 3, stroke or systemic embolism",
          "value": "About 48 patients treated for 1 year per event prevented (3.7 minus 1.6 per 100 patient-years).",
          "src": [
            "N2"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Apixaban 5 mg twice daily, or 2.5 mg twice daily with two or more of: age 80 or older, weight 60 kg or less, serum creatinine 1.5 mg/dL or higher (6% vs 7% got the 2.5 mg dose or its placebo). Aspirin 81 to 324 mg daily, chosen by the investigator (81 mg in 65% vs 64%), double-dummy.",
          "src": [
            "D1",
            "D2"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The ELIQUIS label lists 5 mg twice daily for NVAF and 2.5 mg twice daily with at least 2 of the same three characteristics, matching the trial rule. Its AVERROES table lists on-treatment major bleeding of 45 (1.41%/yr) vs 29 (0.92%/yr) with aspirin.",
          "src": [
            "L1",
            "L2"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Enrollment",
          "value": "5599 patients at 522 centers in 36 countries, September 10, 2007 to December 23, 2009; 37% from North America or Western Europe.",
          "src": [
            "C1",
            "C3"
          ]
        },
        {
          "label": "Early stop",
          "value": "At the first interim analysis (104 events) the benefit exceeded 4 SD; a confirmatory analysis on May 28, 2010 (P=0.000002) led the data and safety monitoring board to advise termination.",
          "src": [
            "C2"
          ]
        },
        {
          "label": "Blinding and adjudication",
          "value": "Double-blind, double-dummy; outcomes adjudicated by a committee unaware of assignment, with strokes and intracranial bleeds reviewed by neurologists.",
          "src": [
            "D1",
            "C4"
          ]
        },
        {
          "label": "Permanent discontinuation",
          "value": "17.9% per year vs 20.5% per year at 2 years (HR 0.88; 95% CI 0.78–0.99); serious adverse events 22% vs 27%.",
          "src": [
            "C5"
          ]
        },
        {
          "label": "Planned size",
          "value": "5600 patients and 226 primary events for 90% power to detect a 35% relative reduction, assuming 3.3% per year with aspirin.",
          "src": [
            "C4"
          ]
        }
      ],
      "funding": {
        "text": "Bristol-Myers Squibb and Pfizer funded the trial and designed it with the steering committee; data were collected, validated and analyzed at the Population Health Research Institute (Hamilton, Canada), with on-site monitoring by the sponsors.",
        "src": [
          "F1",
          "F2"
        ]
      },
      "limitations": [
        {
          "text": "Stopped early for benefit; the authors note this could have inflated the estimate, while pointing out that the stopping boundary was high and had to be crossed on two consecutive reviews.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "Aspirin was the comparator, so the trial does not compare apixaban with a VKA; the authors' comparison with warfarin is indirect.",
          "src": [
            "LM2"
          ]
        },
        {
          "text": "On treatment, the major bleeding hazard ratio point estimate was higher (1.54; 95% CI 0.96–2.45) than in the intention-to-treat analysis.",
          "src": [
            "E2",
            "LM2"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.810 (PDF p.5), Table 1; p.811 (PDF p.6), Table 1 (continued)",
        "quote": "Apixaban (N = 2808) / Aspirin (N = 2791). Age — yr 70±9 / 70±10. Male sex 1660 (59) / 1617 (58). Prior stroke or transient ischemic attack 390 (14) / 374 (13). Hypertension, receiving treatment 2408 (86) / 2429 (87). Heart failure 1118 (40) / 1053 (38). CHADS2 Mean score 2.0±1.1 / 2.1±1.1; 0 or 1 1004 (36) / 1022 (37); 2 1045 (37) / 954 (34); ≥3 758 (27) / 812 (29). Region: North America 408 (15) / 396 (14); Latin America 589 (21) / 596 (21); Western Europe 625 (22) / 633 (23); Eastern Europe 639 (23) / 611 (22); Asia and South Africa 547 (19) / 555 (20)."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main pp.807–808 (PDF pp.2–3), Study Design and Oversight",
        "quote": "... severe renal insufficiency (a serum creatinine level of >2.5 mg per deciliter [221 μmol per liter] or a calculated creatinine clearance of <25 ml per minute) ..."
      },
      {
        "id": "A3",
        "doc": "main",
        "locus": "Main pp.808–809 (PDF pp.3–4), Results, Patients",
        "quote": "A total of 37% of the patients were from North America or Western Europe. In the 30 days before screening, three quarters of the patients had been taking aspirin and 15% had been taking a vitamin K antagonist. Of the 5599 patients enrolled, 2216 (40%) had previously received but discontinued vitamin K antagonist therapy ... In the case of 2387 of the 5599 patients enrolled in the study (43%), the physician had determined that INR measurements could not be obtained or were unlikely to be obtained at the requested intervals. Vitamin K antagonist therapy was considered to be unsuitable for 1195 patients (21%) because the risk of stroke was only moderate, as assessed by a score of 1 on the CHADS2 scale. There were 2092 patients (37%) who did not want to take vitamin K antagonists; in the case of 815 patients (15%), this was the only reason that vitamin K antagonist therapy was unsuitable."
      },
      {
        "id": "A4",
        "doc": "main",
        "locus": "Main p.812 (PDF p.7), Table 2",
        "quote": "Multiple reasons for unsuitability of VKA therapy 1444 (51) / 1440 (52)."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.813 (PDF p.8), Table 3",
        "quote": "Apixaban (N = 2808) / Aspirin (N = 2791), no. of patients with first event (%/yr) / Hazard Ratio (95% CI) / P. Stroke or systemic embolism 51 (1.6) / 113 (3.7) / 0.45 (0.32–0.62) / <0.001. Stroke, systemic embolism, myocardial infarction, death from vascular cause, or major bleeding event 163 (5.3) / 220 (7.2) / 0.74 (0.60–0.90) / 0.003. Ischemic 35 (1.1) / 93 (3.0) / 0.37 (0.25–0.55) / <0.001. Hemorrhagic 6 (0.2) / 9 (0.3) / 0.67 (0.24–1.88) / 0.45. Disabling or fatal 31 (1.0) / 72 (2.3) / 0.43 (0.28–0.65) / <0.001. Death from any cause 111 (3.5) / 140 (4.4) / 0.79 (0.62–1.02) / 0.07. Hospitalization for cardiovascular cause 367 (12.6) / 455 (15.9) / 0.79 (0.69–0.91) / <0.001. Major bleeding 44 (1.4) / 39 (1.2) / 1.13 (0.74–1.75) / 0.57. Intracranial 11 (0.4) / 13 (0.4) / 0.85 (0.38–1.90) / 0.69. Clinically relevant nonmajor 96 (3.1) / 84 (2.7) / 1.15 (0.86–1.54) / 0.35. Footnote: The percent per year is the rate per 100 patient-years of follow-up."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.809 (PDF p.4), Results, Adverse Events",
        "quote": "In an on-treatment analysis, which included only events that occurred in patients while they were receiving the study treatment (i.e., ≤2 days after permanent discontinuation of the study medication), there were 45 major bleeding events (1.4% per year) among patients in the apixaban group, as compared with 29 (0.9% per year) among patients in the aspirin group (hazard ratio, 1.54; 95% CI, 0.96 to 2.45; P = 0.07)."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main p.815 (PDF p.10), Figure 2 (Panels A and B, by subgroup)",
        "quote": "No. of Patients / Aspirin / Apixaban, no. of events (%/yr) / P Value for Interaction. A Stroke or Systemic Embolism: ≥75 yr 1897 / 66 (6.1) / 20 (2.0) (age 0.08); Estimated GFR <50 ml/min 1198 / 36 (5.8) / 16 (2.5) (0.36); Prior stroke or TIA Yes 764 / 33 (8.3) / 10 (2.5) (0.18); Previous VKA use Yes 2216 / 52 (4.2) / 17 (1.4) (0.13). B Major Bleeding: ≥75 yr 1897 / 24 (2.2) / 26 (2.6); Estimated GFR <50 ml/min 1198 / 16 (2.5) / 20 (3.2)."
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main p.811 (PDF p.6), Subgroup Analyses",
        "quote": "There were no significant interactions between the treatment effects and various characteristics of the patients (Fig. 2). ... Among 764 patients who were at high risk because of a prior stroke or transient ischemic attack, there was a reduction in the rate of stroke or systemic embolism with apixaban as compared with aspirin (2.5% per year vs. 8.3% per year; absolute rate reduction, 5.8 percentage points per year)."
      },
      {
        "id": "N1",
        "doc": "main",
        "locus": "Main p.816 (PDF p.11), Discussion",
        "quote": "On the basis of the results of the intention-to-treat analysis, treating 1000 patients for 1 year with apixaban rather than with aspirin would prevent 21 strokes or systemic emboli, 9 deaths, and 33 hospitalizations for cardiovascular causes, at the cost of 2 major bleeding events."
      },
      {
        "id": "N2",
        "doc": "arithmetic",
        "locus": "Derived from Table 3 (Main p.813, PDF p.8)",
        "quote": "Stroke or systemic embolism 51 (1.6) / 113 (3.7) %/yr.",
        "arithmetic": "3.7 − 1.6 = 2.1 events per 100 patient-years; 100/2.1 = 47.6 (about 48) patients treated for 1 year per event prevented. Crude rates, not adjusted."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main p.808 (PDF p.3), Study Design and Oversight",
        "quote": "Patients were randomly assigned to receive apixaban at a dose of 5 mg twice daily or aspirin at a dose of 81 to 324 mg per day. ... In keeping with the double-dummy design, patients who were assigned to receive apixaban also received an aspirin placebo, and those assigned to receive aspirin also received an apixaban placebo. A reduced dose of apixaban (2.5 mg twice daily) was used throughout the study for patients who met two of the following criteria: an age of 80 years or older, a body weight of 60 kg or less, or a serum creatinine level of 1.5 mg per deciliter (133 μmol per liter) or higher. The dose of aspirin was one to four 81-mg tablets daily, with the dose selected at the discretion of the local investigator."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main p.809 (PDF p.4), Results, Study Treatment",
        "quote": "A total of 6% of the patients in the apixaban group and 7% in the aspirin group received 2.5 mg twice a day, according to protocol. A daily dose of 81 mg of aspirin or aspirin placebo was used in the case of 65% of the patients in the apixaban group and 64% in the aspirin group."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Highlights (Dosage and Administration, 2.1)",
        "quote": "[Nonvalvular atrial fibrillation] The recommended dose is 5 mg orally twice daily. (2.1) • In patients with at least 2 of the following characteristics: age greater than or equal to 80 years, body weight less than or equal to 60 kg, or serum creatinine greater than or equal to 1.5 mg/dL, the recommended dose is 2.5 mg orally twice daily. (2.1)"
      },
      {
        "id": "L2",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Section 6.1, Table 3 (Bleeding Events in Patients with Nonvalvular Atrial Fibrillation in AVERROES)",
        "quote": "ELIQUIS N=2798 n (%/year) Aspirin N=2780 n (%/year) Hazard Ratio (95% CI) P-value Major 45 (1.41) 29 (0.92) 1.54 (0.96, 2.45) 0.07"
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.807 (PDF p.2), Study Design and Oversight",
        "quote": "We conducted the study at 522 centers in 36 countries. Enrollment began on September 10, 2007, and was completed on December 23, 2009."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main p.809 (PDF p.4), Results, Early Termination of Study",
        "quote": "The data and safety monitoring committee reviewed the results of the first planned interim analysis of efficacy on February 19, 2010, at which time 104 events had occurred, and observed a treatment benefit in favor of apixaban for the primary outcome that exceeded 4 SD. The results of a confirmatory analysis were reviewed on May 28, 2010, at which time the P value was 0.000002 (z = 4.76), and study termination was recommended. Events that occurred through May 28, 2010, were included in the primary analyses. ... The mean duration of follow-up through May 28, 2010, was 1.1 years."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main p.806 (PDF p.1), Abstract; pp.808–809 (PDF pp.3–4), Results, Patients",
        "quote": "In a double-blind study, we randomly assigned 5599 patients with atrial fibrillation ... A total of 37% of the patients were from North America or Western Europe."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main p.808 (PDF p.3), Outcomes; Statistical Analysis",
        "quote": "All outcomes were adjudicated by a committee whose members were unaware of the treatment assignments. Cases of stroke and intracranial hemorrhage were adjudicated by neurologists. ... We estimated that with a total of 5600 patients enrolled and 226 primary outcome events, the study would have at least 90% power to detect a 35% relative reduction in events with apixaban as compared with aspirin, at a one-side alpha level of 0.025, assuming a rate of the primary outcome of 3.3% per year"
      },
      {
        "id": "C5",
        "doc": "main",
        "locus": "Main pp.810–811 (PDF pp.5–6), Results",
        "quote": "At 2 years, the rates of permanent discontinuation of the study medication were 17.9% per year in the apixaban group and 20.5% per year in the aspirin group; the risk of permanent discontinuation was 12% lower in the apixaban group than in the aspirin group (hazard ratio with apixaban, 0.88; 95% CI, 0.78 to 0.99; P = 0.03). Significantly fewer patients in the apixaban group than in the aspirin group had a serious adverse event (22% vs. 27%, P<0.001)"
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.807 (PDF p.2), Study Design and Oversight",
        "quote": "The study was designed by the steering committee ..., together with the sponsors, Bristol-Myers Squibb and Pfizer. The data were collected, validated, and analyzed at the Population Health Research Institute at Hamilton Health Sciences and McMaster University, Hamilton, Canada, with on-site monitoring by the sponsors."
      },
      {
        "id": "F2",
        "doc": "main",
        "locus": "Main p.817 (PDF p.12)",
        "quote": "Supported by Bristol-Myers Squibb and Pfizer."
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main pp.812–813 (PDF pp.7–8), Discussion",
        "quote": "Although the early termination of the trial is a potential limitation and could theoretically have inflated the estimate of benefit, the threshold for stopping the trial was very high, and the boundary had to be exceeded on two consecutive formal reviews, thereby ensuring the statistical robustness of the findings."
      },
      {
        "id": "LM2",
        "doc": "main",
        "locus": "Main p.814 (PDF p.9), Discussion",
        "quote": "These indirect comparisons suggest that apixaban is more effective than clopidogrel plus aspirin and at least as effective as warfarin. The latter hypothesis is being tested in the ongoing ... (ARISTOTLE; NCT00412984). Neither the intention-to-treat analysis nor the on-treatment analysis showed a significant increase in the risk of major bleeding with apixaban as compared with aspirin, although the point estimate of the hazard ratio was higher in the on-treatment analysis."
      }
    ]
  },
  "engage-af": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Median 72 years (IQR 64–78) in all three groups; 40.1% (warfarin), 40.5% (high-dose) and 39.9% (low-dose) were 75 or older.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Women",
          "value": "37.5% (warfarin), 37.9% (high-dose) and 38.8% (low-dose).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "CrCl 50 mL/min or below in 19.3%, 19.6% and 19.0% (warfarin, high-dose, low-dose). CrCl below 30 was excluded.",
          "src": [
            "A1",
            "D1"
          ]
        },
        {
          "label": "Stroke risk",
          "value": "Mean CHADS2 2.8 (SD 1.0); CHADS2 4–6 in 22.6%, 22.9% and 22.2% (warfarin, high-dose, low-dose).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Prior stroke or TIA",
          "value": "28.3%, 28.1% and 28.5% (warfarin, high-dose, low-dose).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Aspirin at randomization",
          "value": "29.7%, 29.4% and 28.7% (warfarin, high-dose, low-dose).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "VKA-naive",
          "value": "Previous VKA use for 60 days or more was 58.8%, 58.8% and 59.2% (warfarin, high-dose, low-dose); 8,663 of 21,105 patients were VKA-naive.",
          "src": [
            "A1",
            "S1"
          ]
        },
        {
          "label": "Dose halved at randomization",
          "value": "25.4% in each group.",
          "src": [
            "A1"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "High-dose edoxaban",
            "Low-dose edoxaban",
            "Warfarin"
          ],
          "unit": "% per year",
          "comparisons": [
            "High-dose vs warfarin",
            "Low-dose vs warfarin"
          ],
          "rows": [
            {
              "label": "Ischemic stroke",
              "values": [
                "1.25",
                "1.77",
                "1.25"
              ],
              "effects": [
                "HR 1.00 (95% CI 0.83–1.19); P=0.97",
                "HR 1.41 (95% CI 1.19–1.67); P<0.001"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Hemorrhagic stroke",
              "values": [
                "0.26",
                "0.16",
                "0.47"
              ],
              "effects": [
                "HR 0.54 (95% CI 0.38–0.77); P<0.001",
                "HR 0.33 (95% CI 0.22–0.50); P<0.001"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Any intracranial bleeding",
              "values": [
                "0.39",
                "0.26",
                "0.85"
              ],
              "effects": [
                "HR 0.47 (95% CI 0.34–0.63); P<0.001",
                "HR 0.30 (95% CI 0.21–0.43); P<0.001"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Major GI bleeding",
              "values": [
                "1.51",
                "0.82",
                "1.23"
              ],
              "effects": [
                "HR 1.23 (95% CI 1.02–1.50); P=0.03",
                "HR 0.67 (95% CI 0.53–0.83); P<0.001"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Myocardial infarction",
              "values": [
                "0.70",
                "0.89",
                "0.75"
              ],
              "effects": [
                "HR 0.94 (95% CI 0.74–1.19); P=0.60",
                "HR 1.19 (95% CI 0.95–1.49); P=0.13"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Death from any cause",
              "values": [
                "3.99",
                "3.80",
                "4.35"
              ],
              "effects": [
                "HR 0.92 (95% CI 0.83–1.01); P=0.08",
                "HR 0.87 (95% CI 0.79–0.96); P=0.006"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Death from cardiovascular causes",
              "values": [
                "2.74",
                "2.71",
                "3.17"
              ],
              "effects": [
                "HR 0.86 (95% CI 0.77–0.97); P=0.013",
                "HR 0.85 (95% CI 0.76–0.96); P=0.008"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Primary net clinical outcome",
              "values": [
                "7.26",
                "6.79",
                "8.11"
              ],
              "effects": [
                "HR 0.89 (95% CI 0.83–0.96); P=0.003",
                "HR 0.83 (95% CI 0.77–0.90); P<0.001"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Stroke or systemic embolism, intention-to-treat overall period",
              "values": [
                "1.57",
                "2.04",
                "1.80"
              ],
              "effects": [
                "HR 0.87 (97.5% CI 0.73–1.04); P=0.08",
                "HR 1.13 (97.5% CI 0.96–1.34); P=0.10"
              ],
              "src": [
                "E1",
                "E1a"
              ]
            }
          ],
          "note": "High-dose was 60 mg and low-dose 30 mg once daily, each halved for prespecified criteria. Efficacy rows are intention-to-treat over the overall study period. Bleeding rows are the safety population during treatment. The primary net clinical outcome was stroke, systemic embolism, major bleeding or death from any cause.",
          "noteSrc": [
            "E1",
            "E2",
            "D1"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Age 75 or older",
          "text": "Stroke or systemic embolism 1.91 (high-dose), 2.55 (low-dose) and 2.31 (warfarin) %/yr. Interaction P=0.59 (high-dose) and P=0.87 (low-dose).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Dose halved (CrCl 50 or below, weight 60 kg or less, or verapamil or quinidine)",
          "text": "Stroke or systemic embolism 2.32, 3.14 and 2.68 %/yr (interaction P=0.97 and P=0.74). Major bleeding 3.05, 1.50 and 4.85 %/yr, a larger bleeding reduction than without dose halving (interaction P=0.02 and P<0.01).",
          "src": [
            "S1",
            "S2",
            "A2"
          ]
        },
        {
          "label": "Prior VKA use",
          "text": "VKA-naive: 1.49, 1.97 and 2.12 %/yr; VKA-experienced: 1.62, 2.08 and 1.60 %/yr. Interaction P=0.03 and P=0.02.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Center TTR",
          "text": "Centers above 66.4% TTR: 1.41, 1.88 and 1.54 %/yr; 66.4% or below: 1.73, 2.17 and 2.07 %/yr. Interaction P=0.57 and P=0.24.",
          "src": [
            "S1"
          ]
        }
      ],
      "nnt": [
        {
          "label": "High-dose vs warfarin, major bleeding",
          "value": "About 147 per year.",
          "src": [
            "N1"
          ]
        },
        {
          "label": "High-dose vs warfarin, intracranial bleeding",
          "value": "About 217 per year.",
          "src": [
            "N1"
          ]
        },
        {
          "label": "High-dose vs warfarin, cardiovascular death",
          "value": "About 233 per year.",
          "src": [
            "N1"
          ]
        },
        {
          "label": "High-dose vs warfarin, major GI bleeding (harm)",
          "value": "About 357 per year.",
          "src": [
            "N1"
          ]
        },
        {
          "label": "Low-dose vs warfarin, ischemic stroke (harm)",
          "value": "About 192 per year.",
          "src": [
            "N1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "High-dose 60 mg or low-dose 30 mg once daily, halved at randomization or during the study for CrCl 30 to 50 mL/min, weight 60 kg or less, or verapamil or quinidine (dronedarone added by amendment on December 22, 2010). Standard dosing resumed if the interacting drug was stopped. 5330 patients (25.3%) started on a halved dose.",
          "src": [
            "D1",
            "D2"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The SAVAYSA label lists 60 mg once daily for NVAF with CrCl above 50 to 95 mL/min and 30 mg once daily for CrCl 15 to 50. Its boxed warning states it is not for use when CrCl is above 95 mL/min, because ENGAGE AF-TIMI 48 patients in that range had more ischemic stroke with 60 mg than with warfarin. Weight and P-glycoprotein inhibitor reductions in the label apply to DVT and PE, not NVAF, and the trial's low-dose regimen is not a U.S. NVAF regimen.",
          "src": [
            "L1"
          ]
        }
      ],
      "ttr": {
        "text": "Warfarin group median TTR 68.4% (IQR 56.5–77.4); mean 64.9% (SD 18.7). INR was 1.8–3.2 for 83.1% of the treatment period.",
        "src": [
          "T1"
        ]
      },
      "conduct": [
        {
          "label": "Follow-up",
          "value": "Median 2.8 years (1022 days); median treatment exposure 907 days.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Completeness",
          "value": "Primary end point known for 99.5% of 56,346 potential patient-years: one patient was lost to follow-up and 244 withdrew consent.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Stopped study drug permanently",
          "value": "34.5% (warfarin), 34.4% (high-dose) and 33.0% (low-dose).",
          "src": [
            "C2"
          ]
        },
        {
          "label": "Analysis populations",
          "value": "Noninferiority: modified intention-to-treat during treatment (at least one dose). Superiority: intention-to-treat over the overall study period.",
          "src": [
            "C3",
            "C3b"
          ]
        },
        {
          "label": "Noninferiority margin",
          "value": "Upper bound of the one-sided 97.5% CI below 1.38, preserving at least 50% of warfarin's benefit over placebo.",
          "src": [
            "C3"
          ]
        }
      ],
      "funding": {
        "text": "Daiichi Sankyo Pharma Development. The TIMI Study Group coordinated the trial and performed all analyses independently using raw data.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "The low-dose regimen had more ischemic stroke than warfarin (1.77 vs 1.25 %/yr; HR 1.41) and an unfavorable intention-to-treat trend for stroke or systemic embolism (HR 1.13; P=0.10).",
          "src": [
            "E1",
            "E1a"
          ]
        },
        {
          "text": "The U.S. label's boxed warning reports reduced efficacy of 60 mg in NVAF with CrCl above 95 mL/min in ENGAGE AF-TIMI 48 (more ischemic stroke than warfarin).",
          "src": [
            "L1"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.2096 (PDF p.4), Table 1 (warfarin / high-dose / low-dose)",
        "quote": "Age median 72 / 72 / 72; IQR 64–78. Female sex 2641 (37.5) / 2669 (37.9) / 2730 (38.8). Age ≥75 yr 2820 (40.1) / 2848 (40.5) / 2806 (39.9). Prior stroke or TIA 1991 (28.3) / 1976 (28.1) / 2006 (28.5). CHADS2 2.8±1.0; 4–6: 1591 (22.6) / 1613 (22.9) / 1564 (22.2). Dose reduction at randomization 1787 (25.4) / 1784 (25.4) / 1785 (25.4); Creatinine clearance ≤50 ml/min 1361 (19.3) / 1379 (19.6) / 1334 (19.0); Weight ≤60 kg; Use of verapamil or quinidine. Previous use of VKA for ≥60 days 4138 (58.8) / 4140 (58.8) / 4163 (59.2). Aspirin 2092 (29.7) / 2070 (29.4) / 2018 (28.7)."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main p.2096 (PDF p.4), Table 1 footnote ‡",
        "quote": "Patients with a creatinine clearance of 50 ml per minute or less, those with a body weight of 60 kg or less, and those who were receiving the concomitant potent P-glycoprotein inhibitors verapamil or quinidine at randomization received a dose of edoxaban that was reduced by 50%."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.2098 (PDF p.6), Table 2 (ITT overall study period; % of patients/yr: warfarin / high / low)",
        "quote": "Intention-to-treat population in the overall study period 1.80 / 1.57 / 2.04; high vs warfarin 0.87 (0.73–1.04) P 0.08; low 1.13 (0.96–1.34) P 0.10. Hemorrhagic 0.47 / 0.26 / 0.16; 0.54 (0.38–0.77) <0.001; 0.33 (0.22–0.50) <0.001. Ischemic 1.25 / 1.25 / 1.77; 1.00 (0.83–1.19) 0.97; 1.41 (1.19–1.67) <0.001.",
        "note": "95% CI except the ITT primary row, which uses 97.5% CI."
      },
      {
        "id": "E1a",
        "doc": "main",
        "locus": "Main p.2093 (PDF p.1), Abstract",
        "quote": "In the intention-to-treat analysis, there was a trend favoring high-dose edoxaban versus warfarin (hazard ratio, 0.87; 97.5% CI, 0.73 to 1.04; P = 0.08) and an unfavorable trend with low-dose edoxaban versus warfarin (hazard ratio, 1.13; 97.5% CI, 0.96 to 1.34; P = 0.10)."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.2101 (PDF p.9), Table 3 (safety cohort during treatment; net clinical outcomes over overall period)",
        "quote": "Any intracranial bleeding 0.85 / 0.39 / 0.26; 0.47 (0.34–0.63) <0.001; 0.30 (0.21–0.43) <0.001. Gastrointestinal bleeding 1.23 / 1.51 / 0.82; 1.23 (1.02–1.50) 0.03; 0.67 (0.53–0.83) <0.001. Major bleeding 3.43 / 2.75 / 1.61. Net clinical outcome Primary 8.11 / 7.26 / 6.79; 0.89 (0.83–0.96) 0.003; 0.83 (0.77–0.90) <0.001. Primary net clinical outcome = stroke, systemic embolic event, major bleeding, or death from any cause. 95% CI."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main p.2099 (PDF p.7), Table 2 continued (Other end points; rotated table)",
        "quote": "Death any cause 4.35 / 3.99 / 3.80; 0.92 (0.83–1.01) 0.08; 0.87 (0.79–0.96) 0.006. Cardiovascular causes 3.17 / 2.74 / 2.71; 0.86 (0.77–0.97) 0.013; 0.85 (0.76–0.96) 0.008. Myocardial infarction 0.75 / 0.70 / 0.89; 0.94 (0.74–1.19) 0.60; 1.19 (0.95–1.49) 0.13. 95% CI."
      },
      {
        "id": "S1",
        "doc": "supp",
        "locus": "Supplement printed p.32 (PDF p.33), Figure S3 (ITT overall period; %/yr: high / low / warfarin; interaction P high, low)",
        "quote": "Age >=75 Years 8474: 1.91 / 2.55 / 2.31; 0.59, 0.87. Dose Adjusted Yes 5356: 2.32 / 3.14 / 2.68; 0.97, 0.74. VKA Naive Yes 8663: 1.49 / 1.97 / 2.12; No 12441: 1.62 / 2.08 / 1.60; 0.03, 0.02. Center Level TTR >66.4% 9974: 1.41 / 1.88 / 1.54; <=66.4% 10679: 1.73 / 2.17 / 2.07; 0.57, 0.24. All Patients 21105.",
        "note": "Image-only forest plot; values transcribed from a rendered crop of the PDF page."
      },
      {
        "id": "S2",
        "doc": "supp",
        "locus": "Supplement printed p.33 (PDF p.34), Figure S4 (major bleeding, safety population on treatment)",
        "quote": "Dose Adjusted Yes 5330: 3.05 / 1.50 / 4.85; interaction p-value 0.02 (high), <0.01 (low).",
        "note": "Image-only forest plot; values transcribed from a rendered crop of the PDF page."
      },
      {
        "id": "N1",
        "doc": "arithmetic",
        "locus": "Derived from Table 2 (p.2098–2099) and Table 3 (p.2101) annual rates",
        "quote": "Major bleeding 3.43 − 2.75 = 0.68. ICH 0.85 − 0.39 = 0.46. CV death 3.17 − 2.74 = 0.43. Major GI bleeding 1.51 − 1.23 = 0.28 (harm). Ischemic stroke low-dose 1.77 − 1.25 = 0.52 (harm). All % per year.",
        "arithmetic": "100/0.68 = 147.1 (about 147); 100/0.46 = 217.4 (about 217); 100/0.43 = 232.6 (about 233); 100/0.28 = 357.1 (about 357); 100/0.52 = 192.3 (about 192). Per year of treatment; assumes constant annual rates; median follow-up 2.8 years."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main p.2094–2095 (PDF p.2–3), Study Population and Randomization",
        "quote": "Key exclusion criteria were ... an estimated creatinine clearance of less than 30 ml per minute ... The high-dose edoxaban group received 60 mg, and the low-dose group 30 mg. For patients in either group, the dose was halved if any of the following characteristics were present at the time of randomization or during the study: estimated creatinine clearance of 30 to 50 ml per minute, a body weight of 60 kg or less, or the concomitant use of verapamil or quinidine ... A protocol amendment on December 22, 2010, mandated similar dose modifications in the case of concomitant use of dronedarone. After randomization, standard dosing was resumed if verapamil, quinidine, or dronedarone was discontinued."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main p.2097 (PDF p.5), Study Drugs",
        "quote": "A total of 5330 patients (25.3%) received a reduced dose of edoxaban or matching placebo at randomization."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "SAVAYSA label (setid e77d3400-56ad-11e3-949a-0800200c9a66, v28, effective 2025-07-10), Boxed Warning, Sections 1.1, 2.1, 2.2, 5.1",
        "quote": "2.1: The recommended dose is 60 mg once daily in patients with CrCL >50 to ≤ 95 mL/min. Do not use SAVAYSA in patients with CrCL > 95 mL/min. Reduce SAVAYSA dose to 30 mg once daily in patients with CrCL 15 to 50 mL/min. Boxed Warning: In the ENGAGE AF-TIMI 48 study, nonvalvular atrial fibrillation patients with CrCL > 95 mL/min had an increased rate of ischemic stroke with SAVAYSA 60 mg once daily compared to patients treated with warfarin. 2.2 (DVT and PE): Reduce dose to 30 mg once daily for patients with CrCL 15 to 50 mL/min or body weight less than or equal to 60 kg or who use certain P-gp inhibitors."
      },
      {
        "id": "T1",
        "doc": "main",
        "locus": "Main p.2097 (PDF p.5), Study Drugs",
        "quote": "In the warfarin group, the median time in the therapeutic range was 68.4% of the treatment period (interquartile range, 56.5 to 77.4), and the mean (±SD) time in the therapeutic range was 64.9±18.7% of the treatment period; the INR was between 1.8 and 3.2 for 83.1% of the treatment period."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.2097 (PDF p.5), Patients and Follow-up; Study Drugs",
        "quote": "Complete information on the primary end point was ascertained for 99.5% of the total 56,346 patient-years of potential follow-up ... One patient was lost to follow-up, and 244 patients withdrew consent ... The median duration of treatment exposure was 907 days, excluding interruptions; the median follow-up was 1022 days (2.8 years)."
      },
      {
        "id": "C2",
        "doc": "supp",
        "locus": "Supplement printed p.31 (PDF p.32), Table S1",
        "quote": "Permanently discontinued study drug at any time 2417 (34.5) / 2415 (34.4) / 2309 (33.0)."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main p.2095 (PDF p.3), Statistical Analysis",
        "quote": "This analysis included data from patients who underwent randomization and received at least one dose of the study drug during the treatment period (modified intention-to-treat population) ... the upper boundary of the one-sided 97.5% confidence interval for the hazard ratio of the primary efficacy end point comparing edoxaban with warfarin could not exceed 1.38, which was an estimate that preserved at least 50% of the benefit of warfarin over placebo."
      },
      {
        "id": "C3b",
        "doc": "main",
        "locus": "Main p.2096 (PDF p.4), Statistical Analysis (continued)",
        "quote": "was then compared with warfarin in a test of superiority with the use of data from the intention-to-treat population, with all primary-endpoint events that occurred during the overall study period."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.2103 (PDF p.11) and p.2094 (PDF p.2)",
        "quote": "Supported by Daiichi Sankyo Pharma Development. The Thrombolysis in Myocardial Infarction Study Group coordinated the trial and performed all the analyses independently using raw data."
      }
    ]
  },
  "re-cover": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 55.0 vs 54.4 years (median 56 vs 55).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Women",
          "value": "42.0% vs 41.1%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Index event",
          "value": "DVT only 69.1% vs 68.6%; PE only 21.2% vs 21.4%; both 9.5% vs 9.8%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "Mean 105.8 vs 104.4 mL/min (Cockcroft–Gault); CrCl below 30 mL/min was excluded.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Weight",
          "value": "Mean 85.5 vs 84.2 kg; no weight restriction.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Cancer",
          "value": "5.0% vs 4.5%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Previous VTE",
          "value": "25.7% vs 25.4%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Race",
          "value": "White 95.2% vs 94.4%.",
          "src": [
            "A1"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "Dabigatran",
            "Warfarin"
          ],
          "unit": "no. of patients (%) at 6 months",
          "comparisons": [
            "Dabigatran vs warfarin"
          ],
          "rows": [
            {
              "label": "Recurrent VTE or related death, plus 30-day follow-up",
              "values": [
                "34 (2.7)",
                "32 (2.5)"
              ],
              "effects": [
                "HR 1.05 (95% CI 0.65–1.70)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Symptomatic DVT",
              "values": [
                "16 (1.3)",
                "18 (1.4)"
              ],
              "effects": [
                "HR 0.87 (95% CI 0.44–1.71)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Symptomatic nonfatal PE",
              "values": [
                "13 (1.0)",
                "7 (0.6)"
              ],
              "effects": [
                "HR 1.85 (95% CI 0.74–4.64)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "VTE-related death",
              "values": [
                "1 (0.1)",
                "3 (0.2)"
              ],
              "effects": [
                "HR 0.33 (95% CI 0.03–3.15)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "All deaths",
              "values": [
                "21 (1.6)",
                "21 (1.7)"
              ],
              "effects": [
                "HR 0.98 (95% CI 0.53–1.79)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major or clinically relevant nonmajor bleeding",
              "values": [
                "71 (5.6)",
                "111 (8.8)"
              ],
              "effects": [
                "HR 0.63 (95% CI 0.47–0.84); P=0.002"
              ],
              "src": [
                "E2",
                "E3"
              ]
            },
            {
              "label": "Any bleeding",
              "values": [
                "205 (16.1)",
                "277 (21.9)"
              ],
              "effects": [
                "HR 0.71 (95% CI 0.59–0.85)"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Adverse event leading to stopping study drug",
              "values": [
                "115 (9.0)",
                "86 (6.8)"
              ],
              "effects": [
                "HR 1.33 (95% CI 1.01–1.76); P=0.05"
              ],
              "src": [
                "E3",
                "E4"
              ]
            },
            {
              "label": "Dyspepsia (total treatment period)",
              "values": [
                "39 (3.1)",
                "9 (0.7)"
              ],
              "effects": [
                "P<0.001"
              ],
              "src": [
                "E4"
              ]
            }
          ],
          "note": "Efficacy counts are the 1274 vs 1265 patients who took study drug; bleeding counts use treated patients (1273 vs 1266) from first dose to 6 days after the last. Intracranial bleeding: 0 vs 3 events. Gastrointestinal bleeding events: 53 vs 35, the only bleeding type that trended higher with dabigatran.",
          "noteSrc": [
            "E1",
            "E2",
            "E3",
            "C3"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Active cancer at baseline",
          "text": "121 patients: recurrent VTE 3.1% vs 5.3% (interaction P=0.49).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Presenting with symptomatic PE",
          "text": "786 patients: 2.8% vs 3.3% (interaction P=0.41).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Age 75 or older",
          "text": "290 patients: 1.5% vs 1.9% (interaction P=0.45 across age groups).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "CrCl 30 to below 50 mL/min",
          "text": "120 patients: 0.0% vs 4.9% (interaction P=0.92 across CrCl groups).",
          "src": [
            "S1"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Major or clinically relevant nonmajor bleeding avoided",
          "value": "About 31 patients treated for 6 months with dabigatran instead of warfarin per event avoided (crude 8.8% minus 5.6%).",
          "src": [
            "N1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Dabigatran 150 mg twice daily (fixed dose) for 6 months, started once parenteral anticoagulation had run at least 5 days and the true or sham INR was 2.0 or higher on 2 consecutive days. Total parenteral therapy lasted a median of 9 days (IQR 8 to 11).",
          "src": [
            "D1",
            "D2"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The PRADAXA label lists 150 mg twice daily for DVT and PE in adults with CrCl above 30 mL/min after 5 to 10 days of parenteral anticoagulation, lists no dose for CrCl 30 mL/min or less or dialysis, and advises against P-gp inhibitor coadministration when CrCl is below 50 mL/min.",
          "src": [
            "L1"
          ]
        }
      ],
      "ttr": {
        "text": "Warfarin INR 2.0–3.0 for 60% of the time (mean 59.9%), rising from 53% in the first month to 66% in the last; below range 21% and above range 19% of the time.",
        "src": [
          "T1",
          "A1",
          "D1"
        ]
      },
      "conduct": [
        {
          "label": "Enrollment",
          "value": "2564 patients at 228 centers in 29 countries, April 2006 to November 2008; 78.5% from Europe or North America.",
          "src": [
            "C1",
            "C2"
          ]
        },
        {
          "label": "Blinding",
          "value": "Double-blind, double-dummy, with sham INRs from a point-of-care device.",
          "src": [
            "D1"
          ]
        },
        {
          "label": "Analysis populations",
          "value": "Efficacy: modified intention-to-treat (seven dabigatran and 18 warfarin patients who took no study drug were excluded). Safety: by treatment actually received, first dose to 6 days after the last.",
          "src": [
            "C2",
            "C3"
          ]
        },
        {
          "label": "Stopped study drug early",
          "value": "16.0% vs 14.5%; efficacy observation shorter than 6 months in 7.9% vs 7.7%.",
          "src": [
            "C4"
          ]
        },
        {
          "label": "Noninferiority margins",
          "value": "Hazard ratio upper 95% CI below 2.75 and risk difference upper 95% CI below 3.6 percentage points; superiority was tested after noninferiority and was not reached.",
          "src": [
            "C5",
            "C6"
          ]
        }
      ],
      "funding": {
        "text": "Boehringer Ingelheim funded, designed and conducted the trial and analyzed the data with the steering committee, whose members wrote the manuscript.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "Dabigatran was started only after a median of 9 days of parenteral anticoagulation, and the authors state there are no data to support dabigatran alone for acute VTE.",
          "src": [
            "D2"
          ]
        },
        {
          "text": "Mean age was 55, more than 90% had CrCl above 50 mL/min and 95% were white; the authors call for studies in populations that differ markedly.",
          "src": [
            "L2"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.2346 (PDF p.5), Table 1",
        "quote": "Dabigatran (N=1273) / Warfarin (N=1266). Age — yr 55.0±15.8 / 54.4±16.2; Median 56 / 55. Female sex 535 (42.0) / 520 (41.1). White 1212 (95.2) / 1195 (94.4). Weight — kg 85.5±19.2 / 84.2±18.3. Estimated creatinine clearance — ml/min 105.8±40.7 / 104.4±39.9. Deep-vein thrombosis only 880 (69.1) / 869 (68.6); Pulmonary embolism only 270 (21.2) / 271 (21.4); Both 121 (9.5) / 124 (9.8). Cancer 64 (5.0) / 57 (4.5). Previous venous thromboembolism 327 (25.7) / 322 (25.4). Percent of the time that INR was in the therapeutic range NA / 59.9±22.9."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main p.2343 (PDF p.2), Study Patients",
        "quote": "Exclusion criteria were ... an estimated creatinine clearance of less than 30 ml per minute ... There were no weight restrictions."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.2348 (PDF p.7), Table 2, efficacy analysis",
        "quote": "Dabigatran (N=1274) / Warfarin (N=1265) / Hazard ratio (95% CI). During the study period 30 (2.4) / 27 (2.1) / 1.10 (0.65–1.84). During the study period plus an additional 30-day follow-up 34 (2.7) / 32 (2.5) / 1.05 (0.65–1.70). Symptomatic deep-vein thrombosis 16 (1.3) / 18 (1.4) / 0.87 (0.44–1.71). Symptomatic nonfatal pulmonary embolism 13 (1.0) / 7 (0.6) / 1.85 (0.74–4.64). Death related to venous thromboembolism 1 (0.1) / 3 (0.2) / 0.33 (0.03–3.15). All deaths 21 (1.6) / 21 (1.7) / 0.98 (0.53–1.79)."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.2348 (PDF p.7), Table 2, safety analysis",
        "quote": "Major bleeding event 20 (1.6) / 24 (1.9) / 0.82 (0.45–1.48). Intracranial 0 / 3. Major or clinically relevant nonmajor bleeding event 71 (5.6) / 111 (8.8) / 0.63 (0.47–0.84). Any bleeding event 205 (16.1) / 277 (21.9) / 0.71 (0.59–0.85). Site of bleeding event — no. of events: Gastrointestinal 53 / 35. Footnote: The safety analysis of bleeding events was performed on the basis of the number of patients treated with dabigatran (1273) or warfarin (1266) ... Events that occurred during the 6-month treatment period plus a 6-day washout period were included."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main p.2347 (PDF p.6), Results, Safety",
        "quote": "A total of 71 patients in the dabigatran group (5.6%), as compared with 111 in the warfarin group (8.8%), had major or clinically relevant nonmajor bleeding (hazard ratio, 0.63; 95% CI, 0.47 to 0.84; P=0.002). ... The only type of bleeding that showed a trend to higher incidence in the dabigatran group was gastrointestinal hemorrhage (Table 2). There were 115 patients in the dabigatran group (9.0%) and 86 patients in the warfarin group (6.8%) who had an adverse event that led to discontinuation of the study drug (hazard ratio, 1.33; 95% CI, 1.01 to 1.76; P=0.05)."
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main p.2350 (PDF p.9), Table 3, total period of treatment",
        "quote": "Dabigatran (N=1273) / Warfarin (N=1266), total period of treatment. Event leading to discontinuation of study drug 115 (9.0) / 86 (6.8); P=0.05. Dyspepsia 39 (3.1) / 9 (0.7); P<0.001."
      },
      {
        "id": "S1",
        "doc": "supp",
        "locus": "Supplementary Appendix p.3 (PDF p.3), Figure (hazard ratio of the primary outcome, according to subgroup)",
        "quote": "N / Dabigatran / Warfarin (percentages of patients with event) / P-value for interaction. Age >= 75 years 290 / 1.5% / 1.9% (age category p=0.45). Creatinine clearance 30 - <50 mL/min 120 / 0.0% / 4.9% (category p=0.92). Initial symptomatic PE Yes 786 / 2.8% / 3.3% (p=0.41). Active cancer at baseline Yes 121 / 3.1% / 5.3% (p=0.49).",
        "note": "Scanned image page; values read from a 220-dpi render (img/recover-supp-fig-crop.png)."
      },
      {
        "id": "N1",
        "doc": "arithmetic",
        "locus": "Derived from Table 2 (Main p.2348, PDF p.7)",
        "quote": "Major or clinically relevant nonmajor bleeding 71 (5.6) / 111 (8.8).",
        "arithmetic": "8.8 − 5.6 = 3.2 percentage points over 6 months; 100/3.2 = 31.25 (about 31). Crude proportions, not Kaplan–Meier estimates."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main pp.2343–2344 (PDF pp.2–3), Study Design; Random Assignment and Treatment",
        "quote": "In the RE-COVER study, a double-blind, double-dummy, randomized trial, we compared 6 months of treatment with dabigatran, at a fixed dose of 150 mg twice daily, with dose-adjusted warfarin therapy, after initial parenteral anticoagulation. ... adjusted to achieve an INR of 2.0 to 3.0 on a point-of-care coagulometer that was programmed ... to yield either a true INR or a sham INR ... Administration of dabigatran or a placebo that looked identical to dabigatran was initiated, and the parenteral anticoagulant was stopped, once the parenteral anticoagulant had been given for at least 5 days and the true or sham INR was recorded as 2.0 or higher on 2 consecutive days."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main p.2349 (PDF p.8), Discussion",
        "quote": "A limitation of the study is that the first dose of dabigatran, which has a rapid onset of effect, was given only after initial parenteral anticoagulation therapy had been administered for a median of 9 days (interquartile range, 8 to 11). Thus, there are no data to support the use of dabigatran monotherapy for acute venous thromboembolism."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "PRADAXA label (DailyMed setid ba74e3cd-b06f-4145-b284-5fd6b84ff3c9, v48, effective 2025-06-25), Highlights (Dosage and Administration, 2.2) and Section 2.2",
        "quote": "Treatment of DVT and PE in Adult Patients: For patients with CrCl > 30 mL/min: 150 mg orally, twice daily after 5-10 days of parenteral anticoagulation (2.2). Dosing recommendations for patients with CrCl ≤ 30 mL/min or on dialysis cannot be provided. Avoid use of PRADAXA with concomitant P-gp inhibitors in patients with CrCl < 50 mL/min ..."
      },
      {
        "id": "L2",
        "doc": "main",
        "locus": "Main p.2349 (PDF p.8), Discussion",
        "quote": "In the current study, the average age of the patients was 55 years, more than 90% had a creatinine clearance that was higher than 50 ml per minute, and 95% of the study population was white. Therefore, additional studies should be performed that involve patients whose baseline characteristics differ markedly from this population."
      },
      {
        "id": "T1",
        "doc": "main",
        "locus": "Main p.2345 (PDF p.4), Results, Treatment and Follow-up",
        "quote": "The INR was in the therapeutic range 60% of the time (Table 1), improving from 53% during the first month to 66% during the last month. Overall, the INR was below the therapeutic range 21% of the time and above the therapeutic range 19% of the time."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.2343 (PDF p.2), Study Patients",
        "quote": "Patients were recruited from 228 clinical centers in 29 countries."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main p.2345 (PDF p.4), Results, Patients",
        "quote": "From April 2006 through November 2008, a total of 2564 patients were randomly assigned to a study group; 78.5% of the patients were from Europe or North America. Seven patients in the dabigatran group and 18 in the warfarin group did not receive any study medication."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main p.2345 (PDF p.4), Statistical Analysis",
        "quote": "We analyzed efficacy according to a modified intention-to-treat principle, since patients who did not receive any study drug were excluded from all analyses, as was prespecified in the protocol. For safety analyses, including bleeding episodes, events were considered from the time of the first intake of the study drug to 6 days after the last intake of the study drug; these analyses were performed on the basis of the patient's actual treatment with the study drug."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main p.2345 (PDF p.4), Results, Treatment and Follow-up",
        "quote": "The study drug was stopped before 6 months in 204 patients (16.0%) in the dabigatran group ... and in 183 patients (14.5%) in the warfarin group ... The observation time for the assessment of efficacy was shorter than 6 months in 101 patients (7.9%) in the dabigatran group ... and 97 patients (7.7%) in the warfarin group."
      },
      {
        "id": "C5",
        "doc": "main",
        "locus": "Main pp.2344–2345 (PDF pp.3–4), Statistical Analysis",
        "quote": "... 90% power to exclude a hazard ratio of 2.75 and an absolute increase in risk of 3.6 percentage points for the primary outcome with dabigatran, at a one-sided alpha level of 0.025. ... We tested for noninferiority by comparing the upper boundary of the 95% confidence interval for the hazard ratio with the predefined margin of 2.75 and the upper boundary of the 95% confidence interval for the difference in risk with the predefined margin of 3.6 percentage points. If noninferiority was established by both criteria, testing for superiority of dabigatran was to be performed."
      },
      {
        "id": "C6",
        "doc": "main",
        "locus": "Main p.2347 (PDF p.6), Results, Efficacy",
        "quote": "Since noninferiority was established, we tested for superiority and found that it was not reached."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.2343 (PDF p.2), Study Design; p.2350 (PDF p.9)",
        "quote": "The study was funded, designed, and conducted, and the data analyzed, by Boehringer Ingelheim in conjunction with the steering committee, whose members vouch for the accuracy and completeness of the data and the analyses in this report. The members of the steering committee wrote the manuscript and made the decision to submit it for publication. Supported by Boehringer Ingelheim."
      }
    ]
  },
  "einstein-dvt": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 55.8 vs 56.4 years.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Men",
          "value": "57.4% vs 56.3%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "80 mL/min or more in 68.9% vs 68.1%; 30–49 mL/min in 6.6% vs 7.0%. CrCl below 30 mL/min was an exclusion.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Weight above 100 kg",
          "value": "14.2% vs 14.3%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Cause of DVT",
          "value": "Unprovoked 60.9% vs 63.0%; recent surgery or trauma 19.5% in each; active cancer 6.8% vs 5.2%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Previous VTE",
          "value": "19.4% vs 19.2%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Heparin before randomization",
          "value": "73.0% vs 71.0% had LMWH, heparin or fondaparinux before randomization, almost all for 1 day (68.9% vs 66.3%).",
          "src": [
            "A3"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "Acute DVT Study",
          "arms": [
            "Rivaroxaban",
            "Enoxaparin–VKA"
          ],
          "unit": "no. of patients (%), crude",
          "comparisons": [
            "Rivaroxaban vs enoxaparin–VKA"
          ],
          "rows": [
            {
              "label": "Recurrent DVT",
              "values": [
                "14",
                "28"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Nonfatal PE",
              "values": [
                "20",
                "18"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Fatal PE or PE not ruled out",
              "values": [
                "4",
                "6"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Recurrent VTE by day 21 (end of twice-daily dosing)",
              "values": [
                "21 (1.2)",
                "29 (1.7)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Net clinical benefit (recurrent VTE or major bleeding)",
              "values": [
                "51 (2.9)",
                "73 (4.2)"
              ],
              "effects": [
                "HR 0.67 (95% CI 0.47–0.95); P=0.03"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major or clinically relevant nonmajor bleeding",
              "values": [
                "139 (8.1)",
                "138 (8.1)"
              ],
              "effects": [
                "HR 0.97 (95% CI 0.76–1.22); P=0.77"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Clinically relevant nonmajor bleeding",
              "values": [
                "126 (7.3)",
                "119 (7.0)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Major bleeding contributing to death",
              "values": [
                "1 (<0.1)",
                "5 (0.3)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Death through end of intended treatment",
              "values": [
                "38 (2.2)",
                "49 (2.9)"
              ],
              "effects": [
                "HR 0.67 (95% CI 0.44–1.02); P=0.06"
              ],
              "src": [
                "E2"
              ]
            }
          ],
          "note": "Efficacy rows use the intention-to-treat population (1731 vs 1718); bleeding and death rows use the safety population (1718 vs 1711), counting bleeding on treatment or within 2 days after stopping. The recurrent VTE superiority test gave P=0.08.",
          "noteSrc": [
            "E1",
            "E2",
            "E3",
            "C3"
          ]
        },
        {
          "title": "Continued Treatment Study (EINSTEIN-Extension), rivaroxaban 20 mg once daily vs placebo for 6 or 12 more months",
          "arms": [
            "Rivaroxaban",
            "Placebo"
          ],
          "unit": "no. of patients (%)",
          "comparisons": [
            "Rivaroxaban vs placebo"
          ],
          "rows": [
            {
              "label": "Recurrent VTE",
              "values": [
                "8 (1.3)",
                "42 (7.1)"
              ],
              "effects": [
                "HR 0.18 (95% CI 0.09–0.39); P<0.001"
              ],
              "src": [
                "X1"
              ]
            },
            {
              "label": "Major bleeding",
              "values": [
                "4 (0.7)",
                "0"
              ],
              "effects": [
                "P=0.11"
              ],
              "src": [
                "X1"
              ]
            },
            {
              "label": "Major or clinically relevant nonmajor bleeding",
              "values": [
                "36 (6.0)",
                "7 (1.2)"
              ],
              "effects": [
                "HR 5.19 (95% CI 2.3–11.7); P<0.001"
              ],
              "src": [
                "X1"
              ]
            }
          ],
          "note": "1196 patients (602 vs 594) who had finished 6 to 12 months of treatment and for whom continuing was uncertain. The authors summarize 34 recurrences prevented at the cost of 4 major bleeds.",
          "noteSrc": [
            "X1",
            "X2"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Age above 75",
          "text": "Recurrent VTE 4/215 (1.9%) vs 10/225 (4.4%).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "CrCl below 50 mL/min",
          "text": "4/121 (3.3%) vs 6/129 (4.7%).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Active cancer",
          "text": "4/118 (3.4%) vs 5/89 (5.6%). The authors note more data are needed in cancer.",
          "src": [
            "S1",
            "L3"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Net clinical benefit",
          "value": "About 77 patients treated with rivaroxaban instead of enoxaparin–VKA per recurrent VTE or major bleed avoided over the intended 3 to 12 months (crude 4.2% minus 2.9%).",
          "src": [
            "N1"
          ]
        },
        {
          "label": "Continued treatment vs placebo (paper's estimate)",
          "value": "34 recurrences prevented for 4 major bleeds; about 17 patients treated for 6 to 12 months per recurrence prevented (crude 7.1% minus 1.3%).",
          "src": [
            "X2",
            "N2"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Rivaroxaban 15 mg twice daily for 3 weeks, then 20 mg once daily for an intended 3, 6 or 12 months. Comparator: enoxaparin 1.0 mg/kg twice daily for at least 5 days and until INR 2.0 or more for 2 days, with warfarin or acenocoumarol to INR 2.0–3.0 (median enoxaparin 8 days).",
          "src": [
            "D1",
            "T1"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The XARELTO label lists 15 mg twice daily with food for the first 21 days, then 20 mg once daily with food, for DVT and/or PE treatment with CrCl 15 mL/min or more, and avoidance below 15. For extended use after at least 6 months of treatment it lists 10 mg once daily, not the 20 mg used in EINSTEIN-Extension. It notes that EINSTEIN excluded CrCl below 30 mL/min.",
          "src": [
            "L1",
            "L2",
            "D2"
          ]
        }
      ],
      "ttr": {
        "text": "INR 2.0–3.0 for 57.7% of the time (above 3.0 for 16.2%, below 2.0 for 24.4%), rising from 54.1% in month 1 to 66.4% in month 10; INR was 2.0 or higher at the end of enoxaparin in 80.8%.",
        "src": [
          "T1"
        ]
      },
      "conduct": [
        {
          "label": "Enrollment",
          "value": "3449 patients, March 2007 to September 2009; stratified by country; open-label with blinded central adjudication.",
          "src": [
            "C1",
            "C2"
          ]
        },
        {
          "label": "Event-driven stop",
          "value": "Enrollment stopped when about 88 events were expected; treatment was shorter than intended in 5.9% vs 5.5%. Lost to follow-up 0.9% vs 1.0%.",
          "src": [
            "C3",
            "T1"
          ]
        },
        {
          "label": "Stopped study drug early",
          "value": "11.3% vs 14.2% (P=0.010); consent withdrawn 2.0% vs 3.9%.",
          "src": [
            "C4"
          ]
        },
        {
          "label": "Noninferiority margin",
          "value": "Upper 95% CI of the hazard ratio below 2.0, preserving at least 50% of standard therapy's effect.",
          "src": [
            "C3"
          ]
        },
        {
          "label": "Analysis populations",
          "value": "Efficacy: intention-to-treat, stratified by intended duration and adjusted for cancer. Safety: all patients who took study drug.",
          "src": [
            "C3"
          ]
        }
      ],
      "funding": {
        "text": "Bayer Schering Pharma and Ortho-McNeil sponsored the trials and collected the data; the steering committee had final responsibility for design and analyses, and the writing committee wrote the paper.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "Open-label design, so diagnostic-suspicion bias was possible; the authors note confirmed recurrences among suspected cases were lower with rivaroxaban (16% vs 25%).",
          "src": [
            "L4"
          ]
        },
        {
          "text": "Active cancer was present in 6.8% vs 5.2% (Table 1), and the authors state more data are needed for this group.",
          "src": [
            "A1",
            "L3"
          ]
        },
        {
          "text": "Patients with CrCl below 30 mL/min were excluded.",
          "src": [
            "A2"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.2504 (PDF p.6), Table 1, Acute DVT Study columns",
        "quote": "Rivaroxaban (N=1731) / Standard therapy (N=1718). Age — yr 55.8±16.4 / 56.4±16.3. Male sex 993 (57.4) / 967 (56.3). Weight >100 kg 245 (14.2) / 246 (14.3). Creatinine clearance 30–49 ml/min 115 (6.6) / 120 (7.0); ≥80 ml/min 1193 (68.9) / 1170 (68.1). Unprovoked 1055 (60.9) / 1083 (63.0). Recent surgery or trauma 338 (19.5) / 335 (19.5). Active cancer 118 (6.8) / 89 (5.2). Previous VTE 336 (19.4) / 330 (19.2)."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main p.2501 (PDF p.3), Patients",
        "quote": "Exclusion criteria for both studies were another indication for a vitamin K antagonist; a creatinine clearance below 30 ml per minute; ..."
      },
      {
        "id": "A3",
        "doc": "main",
        "locus": "Main p.2505 (PDF p.7), Table 2, Acute DVT Study",
        "quote": "Pretreatment with LMWH, heparin, or fondaparinux 1264 (73.0) / 1213 (71.0); P=0.11. Duration of pretreatment 1 day 1192 (68.9) / 1139 (66.3)."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.2506 (PDF p.8), Table 3, efficacy",
        "quote": "Intention-to-treat population 1731 / 1718. Recurrent VTE 36 (2.1) / 51 (3.0); 0.68 (0.44–1.04); <0.001. Fatal PE 1 / 0. PE could not be ruled out 3 / 6. Nonfatal PE 20 / 18. Recurrent DVT plus PE 1 / 0. Recurrent DVT 14 / 28. Net clinical benefit in terms of VTE plus major bleeding 51 (2.9) / 73 (4.2); 0.67 (0.47–0.95); 0.03.",
        "arithmetic": "Fatal PE or PE not ruled out: 1 + 3 = 4 vs 0 + 6 = 6."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.2506 (PDF p.8), Table 3, safety",
        "quote": "Safety population 1718 / 1711. First major or clinically relevant nonmajor bleeding 139 (8.1) / 138 (8.1); 0.97 (0.76–1.22); 0.77. Major bleeding 14 (0.8) / 20 (1.2); 0.65 (0.33–1.30); 0.21. Contributing to death 1 (<0.1) / 5 (0.3). Clinically relevant nonmajor bleeding 126 (7.3) / 119 (7.0). Total deaths through end of intended treatment period 38 (2.2) / 49 (2.9); 0.67 (0.44–1.02); 0.06."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main pp.2504–2505 (PDF pp.6–7), Results, Clinical Outcomes in the Acute DVT Study",
        "quote": "(hazard ratio, 0.68; 95% confidence interval [CI], 0.44 to 1.04; P<0.001 for noninferiority with a one-sided test, and P = 0.08 for superiority with a two-sided test). ... By day 21 (the end of twice-daily rivaroxaban dosing), the primary efficacy outcome had occurred in 21 patients (1.2%) in the rivaroxaban group and in 29 patients (1.7%) in the standard-therapy group."
      },
      {
        "id": "X1",
        "doc": "main",
        "locus": "Main p.2509 (PDF p.11), Table 4, Continued Treatment Study",
        "quote": "Intention-to-treat population 602 / 594. Recurrent VTE 8 (1.3) / 42 (7.1); 0.18 (0.09–0.39); <0.001. Safety population 598 / 590. First major or clinically relevant nonmajor bleeding 36 (6.0) / 7 (1.2); 5.19 (2.3–11.7); <0.001. Major bleeding 4 (0.7) / 0; NA; 0.11.",
        "arithmetic": "602 + 594 = 1196 in the intention-to-treat analysis.",
        "note": "1197 randomized; 1 excluded because informed consent was invalid (Fig. 1B, p.2503)."
      },
      {
        "id": "X2",
        "doc": "main",
        "locus": "Main p.2508 (PDF p.10), Discussion; Abstract p.2499 (PDF p.1)",
        "quote": "The purpose of the Continued Treatment Study was to explore the benefit-to-risk ratio when treatment with rivaroxaban is administered after 6 to 12 months of anticoagulation. ... Thus, 34 recurrent events were prevented, at the cost of 4 major bleeding events. Abstract: compared rivaroxaban alone (20 mg once daily) with placebo for an additional 6 or 12 months.",
        "note": "Entry required equipoise about continuing anticoagulation (Patients, p.2501)."
      },
      {
        "id": "S1",
        "doc": "supp",
        "locus": "Supplementary Appendix PDF p.11, Appendix Figure 1 (relative efficacy in prespecified subgroups, Acute DVT Study)",
        "quote": "Rivaroxaban n/N (%) / Enoxaparin/VKA n/N (%). Age >75 years 4/215 (1.9) / 10/225 (4.4). Renal function <50 ml/min 4/121 (3.3) / 6/129 (4.7). Active cancer 4/118 (3.4) / 5/89 (5.6).",
        "note": "Image-only figure; read from a 300-dpi render (img/edvt-supp-f1-top.png, img/edvt-supp-f1-cancer2.png). The figure prints no interaction P values."
      },
      {
        "id": "N1",
        "doc": "arithmetic",
        "locus": "Derived from Table 3 (Main p.2506, PDF p.8)",
        "quote": "Net clinical benefit 51 (2.9) / 73 (4.2).",
        "arithmetic": "4.2 − 2.9 = 1.3 percentage points; 100/1.3 = 76.9 (about 77). Crude proportions over the intended 3, 6 or 12 months."
      },
      {
        "id": "N2",
        "doc": "arithmetic",
        "locus": "Derived from Table 4 (Main p.2509, PDF p.11)",
        "quote": "Recurrent VTE 8 (1.3) / 42 (7.1).",
        "arithmetic": "7.1 − 1.3 = 5.8 percentage points; 100/5.8 = 17.2 (about 17). Crude proportions over the intended 6 or 12 months."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main p.2501 (PDF p.3), Treatment Regimens",
        "quote": "In the Acute DVT Study, patients assigned to receive oral rivaroxaban were given 15 mg twice daily for the first 3 weeks, followed by 20 mg once daily for the intended 3, 6, or 12 months of treatment. Patients who were assigned to standard therapy received subcutaneous enoxaparin, 1.0 mg per kilogram of body weight twice daily, and either warfarin or acenocoumarol, started within 48 hours after randomization. Enoxaparin was discontinued when the international normalized ratio (INR) was 2.0 or more for 2 consecutive days and the patient had received at least 5 days of enoxaparin treatment. The dose of the vitamin K antagonist was adjusted to maintain an INR of 2.0 to 3.0."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main p.2501 (PDF p.3), Treatment Regimens",
        "quote": "For the Continued Treatment Study, patients were assigned to either rivaroxaban, 20 mg once daily, or matching placebo for the intended treatment duration of 6 or 12 months."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "XARELTO label (DailyMed setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Highlights (Dosage and Administration, 2.1) and Section 2.1",
        "quote": "Treatment of DVT and/or PE: 15 mg orally twice daily with food for the first 21 days followed by 20 mg orally once daily with food for the remaining treatment (2.1). Reduction in the Risk of Recurrence of DVT and/or PE in patients at continued risk for DVT and/or PE: 10 mg once daily with or without food, after at least 6 months of standard anticoagulant treatment (2.1). Section 2.1 table: Treatment of DVT and/or PE CrCl ≥15 mL/min 15 mg twice daily, after 21 days, transition to 20 mg once daily; CrCl <15 mL/min Avoid Use."
      },
      {
        "id": "L2",
        "doc": "label",
        "locus": "XARELTO label (DailyMed setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Section 8.6",
        "quote": "In the EINSTEIN trials, patients with CrCl values <30 mL/min at screening were excluded from the studies, but administration of XARELTO is expected to result in serum concentrations of rivaroxaban similar to those in patients with moderate renal impairment (CrCl 30 to <50 mL/min) ..."
      },
      {
        "id": "L3",
        "doc": "main",
        "locus": "Main p.2510 (PDF p.12), Discussion",
        "quote": "Finally, the proportion of patients with active cancer at the time of enrollment in the Acute DVT Study was moderate (7% in both groups). Although both the relative efficacy and safety of rivaroxaban were similar to those of standard therapy in these patients, more data are needed for this subgroup."
      },
      {
        "id": "L4",
        "doc": "main",
        "locus": "Main pp.2508–2509 (PDF pp.10–11), Discussion",
        "quote": "First, the Acute DVT Study had an open design and therefore a potential for a diagnostic-suspicion bias; however, the absolute number of patients with a suspected recurrence was slightly higher in the rivaroxaban group, whereas the proportion of patients with recurrences confirmed by the adjudication committee was lower (16%, vs. 25% in the standard-therapy group). This suggests that the open design did not influence the results."
      },
      {
        "id": "T1",
        "doc": "main",
        "locus": "Main pp.2502–2503 (PDF pp.4–5), Results, Treatment and Follow-up",
        "quote": "In the standard-therapy group, the median duration of enoxaparin treatment was 8 days (interquartile range, 6 to 11), and the INR at the end of enoxaparin treatment was 2.0 or higher in 80.8% of patients. Overall, the INR was in the therapeutic range (2.0 to 3.0) for 57.7% of the time, above 3.0 for 16.2% of the time, and below 2.0 for 24.4% of the time. The percentage of time within the therapeutic range varied from 54.1% (month 1) to 66.4% (month 10). Because termination of the study was event-driven, the duration of treatment was shorter than intended for 102 patients (5.9%) in the rivaroxaban group and for 94 patients (5.5%) in the standard-therapy group. In the rivaroxaban group, 15 patients (0.9%) were lost to follow-up as compared with 18 patients (1.0%) in the standard-therapy group."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.2502 (PDF p.4), Results, Study Patients",
        "quote": "From March 2007 through September 2009, a total of 3449 patients underwent randomization in the Acute DVT Study (Fig. 1A)."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main pp.2500–2501 (PDF pp.2–3), Study Design and Oversight; Patients",
        "quote": "The Acute DVT Study was a randomized, open-label study ... All suspected outcome events were classified by a central adjudication committee whose members were unaware of the treatment assignments. ... In both studies, patients were randomly assigned to a study group with the use of a computerized voice–response system, with stratification by country."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main p.2502 (PDF p.4), Statistical Analysis",
        "quote": "Assuming equal efficacy in the two study groups, a total of 88 events would provide a power of 90% to demonstrate that rivaroxaban is noninferior to standard therapy, with the use of a margin of 2.0 for the upper limit of the 95% confidence interval for the observed hazard ratio at a two-sided alpha level of 0.05. This margin corresponds to maintenance of at least 50% of the proven efficacy of standard therapy. ... it was specified a priori that the steering committee would decide to stop enrollment when it was estimated that 88 events would be reached. ... For both studies, the primary efficacy analysis was performed on an intention-to-treat basis with the use of a stratified intended-duration Cox proportional-hazards model, adjusted for the presence of a malignant condition at baseline in the Acute DVT Study ... The safety analyses included all patients who received the assigned study drug. Bleeding events were included in the analyses if they occurred during treatment or within 2 days after discontinuation of the study drug."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main p.2505 (PDF p.7), Table 2, Acute DVT Study",
        "quote": "Premature discontinuation of treatment 196 (11.3) / 244 (14.2); P=0.010. Consent withdrawn 34 (2.0) / 67 (3.9)."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.2500 (PDF p.2), Study Design and Oversight; p.2510 (PDF p.12)",
        "quote": "Both trials were sponsored by Bayer Schering Pharma and Ortho-McNeil. ... The steering committee had final responsibility for the study designs, clinical protocols, study oversight, and verification and analyses of the data. ... The data were collected and maintained by the sponsor. ... The writing committee wrote the manuscript and vouches for the accuracy and completeness of the reported data and analyses. Supported by Bayer Schering Pharma and Ortho-McNeil."
      }
    ]
  },
  "advance-3": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 60.9 vs 60.6 years (range 19–92 vs 19–93).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Women",
          "value": "52.8% vs 53.8%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Weight",
          "value": "Mean 79.9 vs 79.5 kg; body-mass index 28.2 vs 28.1.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function",
          "value": "Estimated CrCl above 60 mL/min in 87.9% vs 88.0%.",
          "src": [
            "A2"
          ]
        },
        {
          "label": "Previous VTE",
          "value": "DVT 1.5% vs 1.7%; PE 0.6% vs 0.4%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Surgery",
          "value": "Previous hip replacement 23.0% vs 23.1%; spinal anesthesia 61.2% vs 59.9%; cemented 27.5% vs 28.7%; osteoarthritis as the indication 57.2% vs 57.8%.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Region",
          "value": "Europe 55.2% vs 55.4%; North America 29.9% vs 29.5%.",
          "src": [
            "A2"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "Apixaban",
            "Enoxaparin"
          ],
          "unit": "no./total no. (%) during the intended treatment period (about 35 days)",
          "comparisons": [
            "Apixaban vs enoxaparin"
          ],
          "rows": [
            {
              "label": "VTE (venographic or symptomatic) or death from any cause (primary)",
              "values": [
                "27/1949 (1.4)",
                "74/1917 (3.9)"
              ],
              "effects": [
                "RR 0.36 (95% CI 0.22–0.54); difference −2.5 points (95% CI −3.5 to −1.5); P<0.001"
              ],
              "src": [
                "E1",
                "E2"
              ]
            },
            {
              "label": "Major VTE (proximal DVT, PE or VTE death)",
              "values": [
                "10/2199 (0.5)",
                "25/2195 (1.1)"
              ],
              "effects": [
                "RR 0.40 (95% CI 0.15–0.80); P=0.01"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Symptomatic VTE or VTE death",
              "values": [
                "4/2708 (0.1)",
                "10/2699 (0.4)"
              ],
              "effects": [
                "RR 0.40 (95% CI 0.01–1.28); P=0.11"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Any DVT",
              "values": [
                "22/1944 (1.1)",
                "68/1911 (3.6)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Death",
              "values": [
                "3/2708 (0.1)",
                "1/2699 (<0.1)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major bleeding",
              "values": [
                "22/2673 (0.8)",
                "18/2659 (0.7)"
              ],
              "effects": [
                "Difference 0.1 points (95% CI −0.3 to 0.6); P=0.54"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Clinically relevant nonmajor bleeding",
              "values": [
                "109/2673 (4.1)",
                "120/2659 (4.5)"
              ],
              "effects": [
                "Difference −0.4 points (95% CI −1.5 to 0.7); P=0.43"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Major or clinically relevant nonmajor bleeding",
              "values": [
                "129/2673 (4.8)",
                "134/2659 (5.0)"
              ],
              "effects": [
                "Difference −0.2 points (95% CI −1.4 to 1.0)"
              ],
              "src": [
                "E3",
                "E4"
              ]
            }
          ],
          "note": "Efficacy denominators are patients with an evaluable outcome (mostly mandatory venography at the end of treatment); bleeding uses treated patients and was counted from the preoperative injection. 13 of the 22 major bleeds with apixaban happened before its first dose (0.3% after it), as did 7 of 18 with enoxaparin before its first postoperative dose (0.4% after it). During follow-up after treatment, symptomatic VTE or VTE-related death: none vs 6 (0.2%).",
          "noteSrc": [
            "E1",
            "E3",
            "E4",
            "E5"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Paper's estimate",
          "value": "One more major VTE prevented for every 147 patients treated with apixaban instead of enoxaparin (absolute reduction 0.7 percentage points).",
          "src": [
            "N1"
          ]
        },
        {
          "label": "From Table 2, primary outcome",
          "value": "About 40 patients treated per primary event prevented (crude 3.9% minus 1.4%), most of them venographic DVT.",
          "src": [
            "N2"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Apixaban 2.5 mg twice daily, first dose 12 to 24 hours after wound closure (mean 19.0 hours), plus placebo injections; or enoxaparin 40 mg subcutaneously once daily started 12 hours (plus or minus 3) before surgery, plus placebo tablets. Both for 32 to 38 days, then bilateral venography.",
          "src": [
            "D1",
            "D2",
            "D3"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The ELIQUIS label lists 2.5 mg twice daily for prophylaxis after hip replacement, with the first dose 12 to 24 hours after surgery and 35 days of treatment, matching the trial regimen.",
          "src": [
            "L1"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Enrollment",
          "value": "5407 patients at 160 sites in 21 countries, March 2007 to May 2009.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Design",
          "value": "Double-blind, double-dummy, stratified by site; an independent committee unaware of assignment adjudicated venograms and all suspected VTE, bleeding, MI, stroke and deaths.",
          "src": [
            "D1",
            "D2"
          ]
        },
        {
          "label": "Testing plan",
          "value": "Noninferiority for the primary outcome (relative-risk upper 95% CI below 1.25), then major VTE (below 1.5), then superiority. A blinded review at 80% enrollment (pooled event rate 3.3%) raised the sample to 5406.",
          "src": [
            "C2",
            "C3"
          ]
        },
        {
          "label": "Not evaluable for the primary outcome",
          "value": "28.0% (759 of 2708) vs 29.0% (782 of 2699): venography not done (363 vs 364) or not interpretable (396 vs 418); 81.2% vs 81.3% were evaluable for major VTE.",
          "src": [
            "C4",
            "C6"
          ]
        },
        {
          "label": "Treatment",
          "value": "Mean 34.0 vs 33.9 days; mean adherence above 99%; 59.5% took an NSAID and 11.7% aspirin at least once.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Adherence by category",
          "value": "80% to 120% of doses taken by 96.9% (apixaban) vs 99.4% (enoxaparin); below 80% in 1.2% vs 0.5%; not available in 1.8% vs 0%.",
          "src": [
            "C5"
          ]
        }
      ],
      "funding": {
        "text": "Bristol-Myers Squibb and Pfizer funded the trial; the steering committee designed and supervised it and wrote the manuscript, and the sponsors collected and analyzed the data.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "28.0% vs 29.0% of patients could not be evaluated for the primary outcome; the authors judge this unlikely to have biased the result because reasons and baseline traits were similar.",
          "src": [
            "C4"
          ]
        },
        {
          "text": "The primary outcome was driven by venographic DVT (any DVT 22 vs 68); symptomatic VTE or VTE death was rare (4 vs 10) and not significantly different.",
          "src": [
            "E1"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "C6",
        "doc": "main",
        "locus": "Main p.2491 (PDF p.5), Figure 1",
        "quote": "363 Did not undergo venography / 364 Did not undergo venography; 396 Had uninterpretable venogram / 418 Had uninterpretable venogram.",
        "note": "Figure 1 is rotated on the page; transcribed from a 250-dpi render (img/advance3-fig1-left.png, img/advance3-fig1-right.png)."
      },
      {
        "id": "C5",
        "doc": "supp",
        "locus": "Supplementary Appendix p.15 (PDF p.16), Table: Summary of Treatment Compliance - Treated Subjects",
        "quote": "Apixaban (n=2673) / Enoxaparin (n = 2659). Not available- N (%) 47 ( 1.8) / 0 ( 0.0). < 80%- N (%) 31 ( 1.2) / 12 ( 0.5). 80% - 120%- N (%) 2591 ( 96.9) / 2643 ( 99.4). > 120%- N (%) 4 ( 0.1) / 4 ( 0.2). MEAN (±SD) 99.4 ± 5.9 / 99.1 ± 5.4."
      },
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.2492 (PDF p.6), Table 1",
        "quote": "Patients Who Underwent Randomization: Apixaban (N = 2708) / Enoxaparin (N = 2699). Female sex 1430 (52.8) / 1451 (53.8). Age — yr Mean 60.9 / 60.6; Range 19–92 / 19–93. Weight — kg Mean 79.9 / 79.5. Body-mass index Mean 28.2 / 28.1. History of venous thromboembolism: Deep-vein thrombosis 41 (1.5) / 47 (1.7); Pulmonary embolism 17 (0.6) / 11 (0.4). Previous orthopedic surgery: Hip replacement 624 (23.0) / 623 (23.1). Type of anesthesia: Spinal 1636/2673 (61.2) / 1593/2659 (59.9)."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main p.2493 (PDF p.7), Table 1 (continued)",
        "quote": "Apixaban (N = 2708) / Enoxaparin (N = 2699). Use of cement 734/2673 (27.5) / 763/2659 (28.7). Indication for surgery: Osteoarthritis 1529/2673 (57.2) / 1536/2659 (57.8). Geographic region: Europe 1495 (55.2) / 1495 (55.4); North America 809 (29.9) / 797 (29.5). Estimated creatinine clearance >60 ml/min 2381 (87.9) / 2376 (88.0)."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.2494 (PDF p.8), Table 2 (Efficacy Outcomes)",
        "quote": "Apixaban / Enoxaparin, no./total no. (%) / Relative Risk (95% CI) / Absolute Difference in Risk (95% CI), percentage points / P Value. Intended treatment period: All venous thromboembolism and death from any cause 27/1949 (1.4) / 74/1917 (3.9) / 0.36 (0.22 to 0.54) / −2.5 (−3.5 to −1.5) / <0.001. Major venous thromboembolism 10/2199 (0.5) / 25/2195 (1.1) / 0.40 (0.15 to 0.80) / −0.7 (−1.3 to −0.2) / 0.01. Symptomatic venous thromboembolism and death from venous thromboembolism 4/2708 (0.1) / 10/2699 (0.4) / 0.40 (0.01 to 1.28) / −0.2 (−0.6 to 0.06) / 0.11. Deep-vein thrombosis All 22/1944 (1.1) / 68/1911 (3.6). Death 3/2708 (0.1) / 1/2699 (<0.1)."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.2490 (PDF p.4), Results, Efficacy",
        "quote": "The primary efficacy outcome occurred in 27 of the 1949 patients in the apixaban group who could be evaluated for that outcome (1.4%) and in 74 of the 1917 patients in the enoxaparin group who could be evaluated (3.9%) (relative risk with apixaban, 0.36; 95% confidence interval [CI], 0.22 to 0.54; one-sided P<0.001 for noninferiority and two-sided P<0.001 for superiority) (Table 2)."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main p.2495 (PDF p.9), Table 3 (Bleeding Events during the Treatment Period)",
        "quote": "Apixaban (N = 2673) / Enoxaparin (N = 2659) / Absolute Risk Difference, percentage points (95% CI) / P Value. Adjudicated major bleeding events: No. of patients 22 / 18; % 0.8 (0.5 to 1.3) / 0.7 (0.4 to 1.1) / 0.1 (–0.3 to 0.6) / 0.54. Events that occurred before the first postoperative dose of study drug 13 (0.5) / 7 (0.3). Adjudicated clinically relevant nonmajor bleeding: No. of patients 109 / 120; % 4.1 (3.4 to 4.9) / 4.5 (3.8 to 5.4) / –0.4 (–1.5 to 0.7) / 0.43. Adjudicated major or clinically relevant nonmajor bleeding events: All events No. of patients 129 / 134; % 4.8 (4.1 to 5.7) / 5.0 (4.3 to 5.9)."
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main p.2493 (PDF p.7), Results, Safety",
        "quote": "The composite of major and clinically relevant nonmajor bleeding occurred in 129 patients who received apixaban (4.8%) and in 134 patients who received enoxaparin (5.0%) (absolute difference in risk, −0.2 percentage points; 95% CI, −1.4 to 1.0)."
      },
      {
        "id": "E5",
        "doc": "main",
        "locus": "Main p.2492 (PDF p.6), Results; p.2496 (PDF p.10), Discussion",
        "quote": "Symptomatic venous thromboembolism or death related to venous thromboembolism during the follow-up period occurred in none of the patients in the apixaban group and in 6 patients (0.2%) in the enoxaparin group. ... Thirteen of the 22 major bleeding events in the apixaban group occurred before the first dose was administered (Table 3). Thus, after initiation of apixaban therapy, the rate of major bleeding was 0.3% (9 of 2673 patients). In the enoxaparin group, 7 of 18 major bleeding events occurred before the first postoperative dose of enoxaparin, and the rate of major bleeding after the first postoperative dose of enoxaparin was thus 0.4% (11 of 2659 patients)."
      },
      {
        "id": "N1",
        "doc": "main",
        "locus": "Main p.2490 (PDF p.4), Results, Efficacy",
        "quote": "The absolute risk reduction with apixaban was 0.7 percentage points (95% CI, 0.2 to 1.3). With this reduction in risk, one additional episode of major venous thromboembolism would be prevented for every 147 patients treated with apixaban rather than enoxaparin."
      },
      {
        "id": "N2",
        "doc": "arithmetic",
        "locus": "Derived from Table 2 (Main p.2494, PDF p.8)",
        "quote": "All venous thromboembolism and death from any cause 27/1949 (1.4) / 74/1917 (3.9); Deep-vein thrombosis All 22/1944 (1.1) / 68/1911 (3.6).",
        "arithmetic": "3.9 − 1.4 = 2.5 percentage points; 100/2.5 = 40 patients treated per primary event prevented. Crude proportions among evaluable patients."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main p.2488 (PDF p.2), Study Design and Oversight",
        "quote": "The study was a randomized, double-blind, double-dummy clinical trial. Potentially eligible patients were identified during a screening period of up to 14 days before surgery and were randomly assigned, with the use of an interactive telephone system, to receive apixaban at a dose of 2.5 mg orally twice daily plus placebo injections once daily or enoxaparin at a dose of 40 mg subcutaneously once daily plus placebo tablets twice daily. The randomization schedule was generated at the randomization center of Bristol-Myers Squibb with the use of SAS software and was stratified according to study site ... Administration of the subcutaneous study medication (enoxaparin or placebo) was to be initiated 12 hours (plus or minus 3 hours) before surgery ... The first dose of the oral study medication (apixaban or placebo) was given 12 to 24 hours after closure of the surgical wound."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main p.2489 (PDF p.3), Study Medications and Assessments",
        "quote": "Study medications were continued for 32 to 38 days, after which mandatory bilateral venography was performed. ... All venograms and all episodes of suspected symptomatic venous thromboembolism, bleeding, myocardial infarction, stroke, thrombocytopenia, and death were adjudicated by an independent central adjudication committee whose members were unaware of the treatment assignments."
      },
      {
        "id": "D3",
        "doc": "main",
        "locus": "Main p.2490 (PDF p.4), Results, Patients",
        "quote": "The first postoperative dose of study medication was given 19.0±4.6 and 18.9±4.6 hours after closure of the surgical wound in the apixaban and enoxaparin groups, respectively."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Section 2.1 (Prophylaxis of Deep Vein Thrombosis Following Hip or Knee Replacement Surgery)",
        "quote": "Prophylaxis of Deep Vein Thrombosis Following Hip or Knee Replacement Surgery The recommended dose of ELIQUIS is 2.5 mg taken orally twice daily. The initial dose should be taken 12 to 24 hours after surgery. • In patients undergoing hip replacement surgery, the recommended duration of treatment is 35 days."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.2490 (PDF p.4), Results, Patients",
        "quote": "Between March 2007 and May 2009, a total of 5407 patients from 160 sites in 21 countries underwent randomization (Fig. 1). ... Mean adherence to the study medication was greater than 99% in both treatment groups (see the Supplementary Appendix). The mean duration of treatment was 34.0±7.7 days in the apixaban group and 33.9±7.8 days in the enoxaparin group. Among the 5332 patients who received at least one dose of the study medication, 3174 (59.5%) received nonsteroidal antiinflammatory drugs, and 622 (11.7%) received aspirin at least once during the treatment period."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main p.2489 (PDF p.3), Statistical Analysis",
        "quote": "We tested the hypothesis that apixaban would be noninferior to enoxaparin with respect to the primary efficacy outcome, using prespecified noninferiority margins in which the maximum value for the upper limit of the 95% confidence interval for relative risk was 1.25. If noninferiority was established for the primary efficacy outcome, the secondary efficacy outcome would be tested for noninferiority with the use of a prespecified margin in which the maximum value for the upper limit of the 95% confidence interval for relative risk was 1.5. Finally, if apixaban met the prespecified criteria for noninferiority with respect to both the primary and secondary efficacy outcomes, we would test for superiority"
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main p.2490 (PDF p.4), Statistical Analysis",
        "quote": "after 80% of the patients had been randomly assigned to a group ... When this review was performed, the aggregate primary event rate was 3.3%; therefore, the sample was increased to 5406 patients"
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main p.2496 (PDF p.10), Discussion",
        "quote": "A total of 28.0% of the patients in the apixaban group (759 of 2708 patients) and 29.0% of the patients in the enoxaparin group (782 of 2699) could not be evaluated for the primary efficacy analyses. These proportions are unlikely to have biased the observed results. Because the patients in the two study groups who could not be evaluated had similar baseline demographic characteristics and similar reasons for not having assessable venograms (Fig. 1), it is probable that the between-group differences in the rates of venous thromboembolism would remain similar. ... Of the patients in the apixaban and enoxaparin groups who underwent randomization, 81.2% (2199 of 2708 patients) and 81.3% (2195 of 2699), respectively, could therefore be evaluated for major venous thromboembolism."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.2488 (PDF p.2), Study Design and Oversight",
        "quote": "The study was designed and supervised by the ADVANCE-3 trial steering committee ... and was funded by Bristol-Myers Squibb and Pfizer. ... The data were collected and analyzed by the study sponsors. The steering committee approved the statistical analysis plan before the database was locked, had full access to the data and analyses, collectively wrote the first and later drafts of the manuscript, made the decision to submit the manuscript for publication"
      }
    ]
  },
  "einstein-pe": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 57.9 vs 57.5 years.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Men",
          "value": "54.1% vs 51.7%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "80 mL/min or more in 64.3% vs 67.0%; 30 to below 50 mL/min in 8.6% vs 7.9%. CrCl below 30 mL/min was an exclusion.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Extent of PE",
          "value": "Extensive (multiple lobes and more than 25% of the pulmonary vasculature) 24.7% vs 23.9%; limited 12.8% vs 12.4%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Concurrent symptomatic DVT",
          "value": "25.1% vs 24.5%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Hospitalized",
          "value": "89.1% vs 89.5%; intensive care 12.9% vs 12.0%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Cause",
          "value": "Unprovoked 64.7% vs 64.3%; active cancer 4.7% vs 4.5%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Heparin before randomization",
          "value": "92.5% vs 92.1% had LMWH, heparin or fondaparinux before randomization, usually for 1 day (57.4% vs 58.0%).",
          "src": [
            "A3"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "Rivaroxaban",
            "Enoxaparin–VKA"
          ],
          "unit": "no. of patients (%), mean study duration about 9 months",
          "comparisons": [
            "Rivaroxaban vs enoxaparin–VKA"
          ],
          "rows": [
            {
              "label": "Recurrent VTE by day 21 (end of twice-daily dosing)",
              "values": [
                "18 (0.7)",
                "21 (0.9)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Fatal PE or death where PE not ruled out (first event)",
              "values": [
                "10",
                "6"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Net clinical benefit (recurrent VTE or major bleeding)",
              "values": [
                "83 (3.4)",
                "96 (4.0)"
              ],
              "effects": [
                "HR 0.85 (95% CI 0.63–1.14); P=0.28"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Clinically relevant nonmajor bleeding",
              "values": [
                "228 (9.5)",
                "235 (9.8)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E4"
              ]
            },
            {
              "label": "Nonfatal major bleeding in a critical site",
              "values": [
                "7 (0.3)",
                "26 (1.1)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Intracranial (nonfatal, critical site)",
              "values": [
                "1 (<0.1)",
                "10 (0.4)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Fatal bleeding",
              "values": [
                "2 (<0.1)",
                "3 (0.1)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Death during intended treatment",
              "values": [
                "58 (2.4)",
                "50 (2.1)"
              ],
              "effects": [
                "HR 1.13 (95% CI 0.77–1.65); P=0.53"
              ],
              "src": [
                "E4"
              ]
            }
          ],
          "note": "Efficacy rows use the intention-to-treat population (2419 vs 2413); bleeding rows use patients who took study drug (2412 vs 2405), counting events on treatment or within 2 days after the last dose. Superiority for recurrent VTE: P=0.57. Per-protocol HR 1.07 (95% CI 0.70–1.63).",
          "noteSrc": [
            "E1",
            "E2",
            "E3",
            "C3"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Limited PE at baseline",
          "text": "Recurrent VTE 1.6% (5 of 309) vs 1.3% (4 of 299).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Intermediate PE",
          "text": "2.5% (35 of 1392) vs 2.2% (31 of 1424).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Extensive PE",
          "text": "1.7% (10 of 597) vs 1.4% (8 of 576). The paper reports subgroup results as consistent with the overall effect; no interaction P values are given in the text.",
          "src": [
            "S1"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Major bleeding avoided",
          "value": "About 91 patients treated with rivaroxaban instead of enoxaparin–VKA per major bleed avoided over the trial (crude 2.2% minus 1.1%).",
          "src": [
            "N1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Rivaroxaban 15 mg twice daily for 3 weeks, then 20 mg once daily for an intended 3, 6 or 12 months (most 6 or 12). Comparator: enoxaparin 1.0 mg/kg twice daily for at least 5 days and until INR 2.0 or more for 2 days, with warfarin or acenocoumarol to INR 2.0–3.0 (median enoxaparin 8 days). The first 400 patients had repeat lung imaging at 3 weeks to confirm the dose.",
          "src": [
            "D1",
            "D2",
            "T1",
            "C3"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The XARELTO label lists 15 mg twice daily with food for the first 21 days, then 20 mg once daily with food, for DVT and/or PE with CrCl 15 mL/min or more, and avoidance below 15. It notes that EINSTEIN excluded CrCl below 30 mL/min.",
          "src": [
            "L1",
            "L2"
          ]
        }
      ],
      "ttr": {
        "text": "INR 2.0–3.0 for 62.7% of the time (above 3.0 for 15.5%, below 2.0 for 21.8%), from 57.8% in the first month to 72.7% in month 11; INR was 2.0 or more at the end of enoxaparin in 83%.",
        "src": [
          "T1"
        ]
      },
      "conduct": [
        {
          "label": "Enrollment",
          "value": "4832 patients at 263 sites in 38 countries, March 2007 to March 2011; stratified by country and intended duration.",
          "src": [
            "C1",
            "C2"
          ]
        },
        {
          "label": "Design",
          "value": "Open-label, event-driven noninferiority trial; blinded central adjudication of baseline imaging and outcomes.",
          "src": [
            "C2",
            "C3"
          ]
        },
        {
          "label": "Noninferiority margin",
          "value": "Upper 95% CI of the hazard ratio below 2.0; 88 events targeted.",
          "src": [
            "C3"
          ]
        },
        {
          "label": "Follow-up",
          "value": "Treatment shorter than intended in 5.2% vs 5.5% because of the event-driven stop; lost to follow-up 0.3% vs 0.4%. Rivaroxaban adherence above 80% in 94.2%.",
          "src": [
            "T1"
          ]
        },
        {
          "label": "Stopped study drug early",
          "value": "10.7% vs 12.3% (P=0.07); consent withdrawn 2.7% vs 4.9%.",
          "src": [
            "C4"
          ]
        }
      ],
      "funding": {
        "text": "Bayer HealthCare and Janssen Pharmaceuticals sponsored the trial and collected and held the data; the steering committee had final responsibility for design, oversight and analyses, and the writing committee wrote the paper.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "Open-label design; the authors note confirmed events among suspected recurrences were similar (10.2% vs 9.7%) and suggest any bias was slightly against rivaroxaban.",
          "src": [
            "L3"
          ]
        },
        {
          "text": "Patients given fibrinolytics, thrombectomy or a vena cava filter for the current episode were excluded, so the population excludes those for whom fibrinolysis was planned.",
          "src": [
            "A2",
            "L4"
          ]
        },
        {
          "text": "Almost all patients had heparin before randomization (usually 1 day); the authors consider this brief exposure unlikely to matter.",
          "src": [
            "L5"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.1290 (PDF p.4), Table 1",
        "quote": "Rivaroxaban (N=2419) / Standard therapy (N=2413). Mean age — yr 57.9±7.3 / 57.5±7.2. Male sex 1309 (54.1) / 1247 (51.7). Creatinine clearance 30 to <50 ml/min 207 (8.6) / 191 (7.9); ≥80 ml/min 1555 (64.3) / 1617 (67.0). Anatomical extent: Limited: ≤25% of vasculature of a single lobe 309 (12.8) / 299 (12.4); Extensive: multiple lobes and >25% of entire pulmonary vasculature 597 (24.7) / 576 (23.9). Concurrent symptomatic deep-vein thrombosis 606 (25.1) / 590 (24.5). Hospitalized 2156 (89.1) / 2160 (89.5). Admitted to intensive care unit 311 (12.9) / 289 (12.0). Unprovoked 1566 (64.7) / 1551 (64.3). Active cancer 114 (4.7) / 109 (4.5).",
        "note": "The printed age SDs (±7.3 / ±7.2) look implausibly small for a range of adults; only the means are shown."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main p.1288 (PDF p.2), Patients",
        "quote": "Patients were ineligible if they had received a therapeutic dose of low-molecular-weight heparin, fondaparinux, or unfractionated heparin for more than 48 hours ... if thrombectomy had been performed, a vena cava filter placed, or a fibrinolytic agent administered for treatment of the current episode ... Other criteria for ineligibility were another indication for a vitamin K antagonist; a creatinine clearance below 30 ml per minute; ..."
      },
      {
        "id": "A3",
        "doc": "main",
        "locus": "Main p.1291 (PDF p.5), Table 2",
        "quote": "Prerandomization treatment with low-molecular-weight heparin, heparin, or fondaparinux 2237 (92.5) / 2223 (92.1); P=0.62. Duration of prerandomization treatment 1 day 1389 (57.4) / 1400 (58.0). Mean study duration — days 263 / 268. Reasons for premature discontinuation: Any reason 258 (10.7) / 297 (12.3); P=0.07. Consent withdrawn 66 (2.7) / 118 (4.9)."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.1292 (PDF p.6), Table 3, efficacy",
        "quote": "Intention-to-treat population 2419 / 2413. Recurrent venous thromboembolism 50 (2.1) / 44 (1.8); 1.12 (0.75–1.68); 0.003. Type of first recurrence: Fatal pulmonary embolism 2 / 1; Death in which pulmonary embolism could not be ruled out 8 / 5; Nonfatal pulmonary embolism 22 / 19; Recurrent deep-vein thrombosis 18 / 17. Net clinical benefit 83 (3.4) / 96 (4.0); 0.85 (0.63–1.14); 0.28.",
        "arithmetic": "Fatal PE or PE not ruled out: 2 + 8 = 10 vs 1 + 5 = 6."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.1292 (PDF p.6), Table 3, safety",
        "quote": "No. of patients 2412 / 2405. First episode of major or clinically relevant nonmajor bleeding 249 (10.3) / 274 (11.4); 0.90 (0.76–1.07); 0.23. Major bleeding Any 26 (1.1) / 52 (2.2); 0.49 (0.31–0.79); 0.003. Fatal 2 (<0.1) / 3 (0.1). Other nonfatal episode in a critical site 7 (0.3) / 26 (1.1); Intracranial 1 (<0.1) / 10 (0.4)."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main p.1294 (PDF p.8), Results, Clinical Outcomes",
        "quote": "for a hazard ratio of 1.12 (95% confidence interval [CI], 0.75 to 1.68; P=0.003 for a one-sided noninferiority margin of 2.0 and P=0.57 for superiority). By day 21, at the end of twice-daily rivaroxaban administration, the primary efficacy outcome had occurred in 18 patients (0.7%) in the rivaroxaban group and in 21 patients (0.9%) in the standard-therapy group (Fig. 2A). The results of the on-treatment and per-protocol analyses were similar to those of the intention-to-treat analysis, with hazard ratios of 1.12 (95% CI, 0.73 to 1.72) and 1.07 (95% CI, 0.70 to 1.63), respectively."
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main p.1293 (PDF p.7), Table 3 (continued)",
        "quote": "Clinically relevant nonmajor bleeding episode 228 (9.5) / 235 (9.8). Death during intended treatment period 58 (2.4) / 50 (2.1); 1.13 (0.77–1.65); 0.53."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main p.1294 (PDF p.8), Results, Clinical Outcomes",
        "quote": "The rates of recurrent venous thromboembolism among patients with anatomically limited, intermediate, or extensive pulmonary embolism at baseline were 1.6% (5 of 309 patients), 2.5% (35 of 1392), and 1.7% (10 of 597), respectively, in the rivaroxaban group and 1.3% (4 of 299), 2.2% (31 of 1424), and 1.4% (8 of 576), respectively, in the standard-therapy group. ... The relative primary efficacy and principal safety outcomes across the prespecified subgroups were consistent with the observed overall effects (see the Supplementary Appendix)."
      },
      {
        "id": "N1",
        "doc": "arithmetic",
        "locus": "Derived from Table 3 (Main p.1292, PDF p.6)",
        "quote": "Major bleeding episode Any 26 (1.1) / 52 (2.2).",
        "arithmetic": "2.2 − 1.1 = 1.1 percentage points; 100/1.1 = 90.9 (about 91). Crude proportions over a mean study duration of about 9 months (263 vs 268 days)."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main p.1289 (PDF p.3), Randomization and Treatment Regimens",
        "quote": "Patients who were assigned to the rivaroxaban group were given 15 mg twice daily for the first 3 weeks, followed by 20 mg once daily. Patients who were assigned to the standard-therapy group received enoxaparin at a dose of 1.0 mg per kilogram of body weight twice daily and either warfarin or acenocoumarol, started within 48 hours after randomization. Enoxaparin was discontinued when the international normalized ratio (INR) was 2.0 or more for 2 consecutive days and the patient had received at least 5 days of enoxaparin treatment. The dose of the vitamin K antagonist was adjusted to maintain an INR of 2.0 to 3.0."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main p.1291 (PDF p.5), Table 2",
        "quote": "Intended duration of treatment 3 mo 127 (5.3) / 122 (5.1); 6 mo 1387 (57.3) / 1387 (57.5); 12 mo 905 (37.4) / 904 (37.5)."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "XARELTO label (DailyMed setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Highlights (Dosage and Administration, 2.1) and Section 2.1",
        "quote": "Treatment of DVT and/or PE: 15 mg orally twice daily with food for the first 21 days followed by 20 mg orally once daily with food for the remaining treatment (2.1). Section 2.1 table: Treatment of DVT and/or PE CrCl ≥15 mL/min 15 mg twice daily, after 21 days, transition to 20 mg once daily; CrCl <15 mL/min Avoid Use."
      },
      {
        "id": "L2",
        "doc": "label",
        "locus": "XARELTO label (DailyMed setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Section 8.6",
        "quote": "In the EINSTEIN trials, patients with CrCl values <30 mL/min at screening were excluded from the studies, but administration of XARELTO is expected to result in serum concentrations of rivaroxaban similar to those in patients with moderate renal impairment (CrCl 30 to <50 mL/min) ..."
      },
      {
        "id": "L3",
        "doc": "main",
        "locus": "Main p.1296 (PDF p.10), Discussion",
        "quote": "Since the study had an open design, there is a potential for a diagnostic-suspicion bias. Indeed, the absolute number of patients with suspected recurrence was higher in the rivaroxaban group, and the proportions of patients with confirmed events were similar in the two groups (10.2% in the rivaroxaban group and 9.7% in the standard-therapy group). This finding suggests that the open design may have caused a slight bias against rivaroxaban."
      },
      {
        "id": "L4",
        "doc": "main",
        "locus": "Main p.1296 (PDF p.10), Discussion",
        "quote": "We believe that our population is representative of the spectrum of patients who present with symptomatic pulmonary embolism, with the exception of those for whom fibrinolytic therapy is planned."
      },
      {
        "id": "L5",
        "doc": "main",
        "locus": "Main p.1296 (PDF p.10), Discussion",
        "quote": "Before randomization, almost all patients received low-molecular-weight heparin ... In nearly 60% of patients in our study, this therapy was limited to 1 day, and less than 2% of patients received more than 2 days of treatment before enrollment. It seems unlikely that this brief exposure would have significant effects on the study outcomes."
      },
      {
        "id": "T1",
        "doc": "main",
        "locus": "Main pp.1293–1294 (PDF pp.7–8), Results, Treatment and Follow-up",
        "quote": "In the standard-therapy group, the median duration of enoxaparin treatment was 8 days (interquartile range, 6 to 11), and the INR at the end of enoxaparin treatment was 2.0 or more in 83% of patients. The percentage of time during which the INR was in the therapeutic range (2.0 to 3.0) was 62.7%; the corresponding percentages for an INR above 3.0 and below 2.0 were 15.5% and 21.8%. The percentage of time within the therapeutic range ranged from 57.8% (during the first month) to 72.7% (during month 11). In the rivaroxaban group, adherence to therapy was above 80% in 94.2% of patients. As a result of termination of the event-driven study, the treatment duration was less than intended in 125 patients (5.2%) in the rivaroxaban group and 132 patients (5.5%) in the standard-therapy group. A total of 8 patients (0.3%) in the rivaroxaban group and 10 patients (0.4%) in the standard-therapy group were lost to follow-up."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.1293 (PDF p.7), Results, Patients",
        "quote": "From March 2007 through March 2011, we enrolled 4832 patients — 2419 who were assigned to receive rivaroxaban and 2413 who were assigned to receive enoxaparin and a vitamin K antagonist (standard therapy) — at 263 sites in 38 countries (Fig. 1)."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main p.1288 (PDF p.2), Study Design and Organization; Randomization",
        "quote": "The EINSTEIN–PE study was a randomized, open-label trial ... A central committee whose members were unaware of the study-group assignments adjudicated the results of all baseline lung-imaging tests and all suspected outcome events. ... Randomization was performed with the use of a computerized voice-response system and was stratified according to country and the intended treatment duration (3, 6, or 12 months)."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main pp.1291–1293 (PDF pp.5–7), Statistical Analysis",
        "quote": "The study was designed as an event-driven, noninferiority study. Assuming equal efficacy of the two study treatments, we determined that 88 events would provide a power of 90% to show that rivaroxaban was noninferior to standard therapy, using a margin of 2.0 for the upper limit of the 95% confidence interval for the observed hazard ratio ... we included a dose-confirmation phase in which the initial 400 patients underwent repeat lung imaging at 3 weeks. ... The primary efficacy analysis was performed on an intention-to-treat basis ... The population for the safety analysis was defined as all patients who received at least one dose of a study drug. Bleeding events were included in the analysis if they occurred during treatment or within 2 days after the last dose of a study drug."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main p.1291 (PDF p.5), Table 2",
        "quote": "Reasons for premature discontinuation of treatment: Any reason 258 (10.7) / 297 (12.3); P=0.07. Consent withdrawn 66 (2.7) / 118 (4.9)."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.1288 (PDF p.2), Study Design and Organization; p.1296 (PDF p.10)",
        "quote": "The trial was sponsored by Bayer HealthCare and Janssen Pharmaceuticals. The steering committee had final responsibility for the study design, clinical protocol, study oversight, data verification, and analyses. ... The trial sponsor collected and maintained all the data. ... The writing committee wrote the manuscript, made the decision to submit the manuscript for publication, and vouches for the accuracy and completeness of the data. Supported by Bayer HealthCare and Janssen Pharmaceuticals."
      }
    ]
  },
  "amplify": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 57.2 vs 56.7 years.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Men",
          "value": "58.3% vs 59.1%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Weight",
          "value": "Mean 84.6 kg in each group; 60 kg or less 8.6% vs 9.1%; 100 kg or more 19.4% vs 19.2%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "Above 80 mL/min 64.0% vs 65.0%; above 30 to 50 mL/min 6.0% vs 5.5%; missing 9.1% vs 8.9%. CrCl below 25 mL/min or creatinine above 2.5 mg/dL was an exclusion.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Qualifying diagnosis",
          "value": "DVT 65.0% vs 65.9%; PE 25.2% in each; PE with DVT 9.4% vs 8.3%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Unprovoked VTE",
          "value": "89.8% in each group; provoked VTE without a persistent risk factor was an exclusion.",
          "src": [
            "A3",
            "A2"
          ]
        },
        {
          "label": "Active cancer",
          "value": "2.5% vs 2.8%; patients with cancer planned for long-term LMWH were excluded.",
          "src": [
            "A3",
            "A2"
          ]
        },
        {
          "label": "Heparin before randomization",
          "value": "None in 13.3% vs 14.1%; more than 48 hours in 0.8% vs 1.0%.",
          "src": [
            "A3"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "Apixaban",
            "Enoxaparin–warfarin"
          ],
          "unit": "no. (%) during the 6-month intended treatment period",
          "comparisons": [
            "Apixaban vs conventional therapy"
          ],
          "rows": [
            {
              "label": "DVT only (first recurrence)",
              "values": [
                "20 (0.8)",
                "33 (1.3)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Nonfatal PE with or without DVT",
              "values": [
                "27 (1.0)",
                "23 (0.9)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Fatal PE or death where PE not ruled out",
              "values": [
                "12",
                "15"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Clinically relevant nonmajor bleeding",
              "values": [
                "103 (3.8)",
                "215 (8.0)"
              ],
              "effects": [
                "RR 0.48 (95% CI 0.38–0.60)"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Nonfatal major bleeding at a critical site",
              "values": [
                "4 (0.1)",
                "14 (0.5)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Intracranial (critical site)",
              "values": [
                "3 (0.1)",
                "6 (0.2)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Gastrointestinal major bleeding",
              "values": [
                "7 (0.3)",
                "18 (0.7)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Any bleeding",
              "values": [
                "415/2676 (15.5)",
                "695/2689 (25.8)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Recurrent VTE, VTE-related death or major bleeding",
              "values": [
                "73/2609 (2.8)",
                "118/2635 (4.5)"
              ],
              "effects": [
                "RR 0.62 (95% CI 0.47–0.83); P=0.001"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Death during intended treatment",
              "values": [
                "41/2676 (1.5)",
                "52/2689 (1.9)"
              ],
              "effects": [
                "RR 0.79 (95% CI 0.53–1.19)"
              ],
              "src": [
                "E3"
              ]
            }
          ],
          "note": "Efficacy rows count the intention-to-treat patients whose 6-month outcome status was documented (2609 vs 2635); bleeding rows use treated patients (2676 vs 2689) from first dose to 48 hours after the last. Major bleeding risk difference −1.1 percentage points (95% CI −1.7 to −0.6).",
          "noteSrc": [
            "E1",
            "E2",
            "E4",
            "C3"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "DVT at enrollment",
          "text": "Recurrent VTE or VTE-related death 38 of 1698 (2.2%) vs 47 of 1736 (2.7%); RR 0.83 (95% CI 0.54–1.26).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "PE at enrollment",
          "text": "21 of 900 (2.3%) vs 23 of 886 (2.6%); RR 0.90 (95% CI 0.50–1.61).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Centers with warfarin time in range above 68%",
          "text": "The paper reports efficacy and the major-bleeding reduction were consistent with the overall result.",
          "src": [
            "S2"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Major bleeding avoided",
          "value": "About 83 patients treated for 6 months with apixaban instead of enoxaparin–warfarin per major bleed avoided (crude 1.8% minus 0.6%).",
          "src": [
            "N1"
          ]
        },
        {
          "label": "Major or clinically relevant nonmajor bleeding avoided",
          "value": "About 19 per 6 months (crude 9.7% minus 4.3%).",
          "src": [
            "N1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Apixaban 10 mg twice daily for 7 days, then 5 mg twice daily for 6 months. Comparator: enoxaparin 1 mg/kg every 12 hours for at least 5 days, stopped when the blinded INR reached 2.0 or more, with warfarin to INR 2.0–3.0 (median enoxaparin 6.5 days).",
          "src": [
            "D1",
            "T1"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The ELIQUIS label lists 10 mg twice daily for 7 days, followed by 5 mg twice daily, for DVT and PE, and 2.5 mg twice daily to reduce recurrence after initial therapy. It lists no renal dose adjustment for VTE and notes that efficacy studies did not enroll ESRD on dialysis or CrCl below 15 mL/min.",
          "src": [
            "L1",
            "L2"
          ]
        }
      ],
      "ttr": {
        "text": "INR 2.0–3.0 for 61% of the time (above 3.0 for 16%, below 2.0 for 23%), calculated from day 15 and corrected for planned interruptions.",
        "src": [
          "T1",
          "C3"
        ]
      },
      "conduct": [
        {
          "label": "Enrollment",
          "value": "5400 patients at 358 centers in 28 countries, August 2008 to August 2012; 5 from one center were excluded for missing source documents.",
          "src": [
            "C1",
            "C2"
          ]
        },
        {
          "label": "Blinding",
          "value": "Double-blind, double-dummy, with sham INRs from an encrypted point-of-care device; blinded central adjudication.",
          "src": [
            "D1",
            "F1"
          ]
        },
        {
          "label": "Noninferiority margins",
          "value": "Upper 95% CI below 1.80 for relative risk (preserving at least 70% of conventional therapy's effect) and below 3.5 percentage points for risk difference; superiority then tested for major bleeding first.",
          "src": [
            "C3"
          ]
        },
        {
          "label": "Stopped study drug early",
          "value": "377 of 2676 apixaban vs 413 of 2689 conventional-therapy patients; 14 lost to follow-up in each group.",
          "src": [
            "C2"
          ]
        },
        {
          "label": "Adherence",
          "value": "80% or more in 96% of apixaban patients.",
          "src": [
            "T1"
          ]
        }
      ],
      "funding": {
        "text": "Bristol-Myers Squibb and Pfizer sponsored the trial and held the data; the steering committee, including Pfizer employees, had final responsibility for design, oversight and analyses.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "The authors state more information is needed in patients with cancer, low body weight, or CrCl below 50 mL/min.",
          "src": [
            "L3"
          ]
        },
        {
          "text": "Provoked VTE without a persistent risk factor, cancer planned for long-term LMWH, and planned treatment under 6 months were exclusions, so 89.8% had unprovoked VTE.",
          "src": [
            "A2",
            "A3"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.802 (PDF p.4), Table 1",
        "quote": "Apixaban (N=2691) / Conventional therapy (N=2704). Age — yr 57.2±16.0 / 56.7±16.0. Male sex 1569 (58.3) / 1598 (59.1). Weight Mean — kg 84.6±19.8 / 84.6±19.8; ≤60 kg 231 (8.6) / 245 (9.1); ≥100 kg 522 (19.4) / 518 (19.2). Creatinine clearance >30 to ≤50 ml/min 161 (6.0) / 148 (5.5); >80 ml/min 1721 (64.0) / 1757 (65.0); Data missing 246 (9.1) / 240 (8.9). Deep-vein thrombosis 1749 (65.0) / 1783 (65.9); Pulmonary embolism 678 (25.2) / 681 (25.2); Pulmonary embolism with deep-vein thrombosis 252 (9.4) / 225 (8.3)."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main pp.800–801 (PDF pp.2–3), Patients",
        "quote": "Patients were excluded if they had active bleeding, a high risk of bleeding, or other contraindications to treatment with enoxaparin and warfarin; if they had cancer and long-term treatment with low-molecular-weight heparin was planned; if their deep-vein thrombosis or pulmonary embolism was provoked in the absence of a persistent risk factor for recurrence; if less than 6 months of anticoagulant treatment was planned ... Additional exclusion criteria were ... a serum creatinine level of more than 2.5 mg per deciliter (220 μmol per liter), or a calculated creatinine clearance of less than 25 ml per minute."
      },
      {
        "id": "A3",
        "doc": "main",
        "locus": "Main p.803 (PDF p.5), Table 1 (continued)",
        "quote": "Unprovoked 2416 (89.8) / 2429 (89.8). Active cancer 66 (2.5) / 77 (2.8). Treatment with low-molecular-weight heparin, heparin, or fondaparinux before randomization: None 358 (13.3) / 381 (14.1); >48 hr 22 (0.8) / 26 (1.0)."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.804 (PDF p.6), Table 2, efficacy",
        "quote": "No. of patients 2609 / 2635. First recurrent VTE or VTE-related death 59 (2.3) / 71 (2.7); 0.84 (0.60–1.18); <0.001. Fatal PE 1 (<0.1) / 2 (0.1). Death for which PE could not be ruled out 11 (0.4) / 13 (0.5). Nonfatal PE with or without DVT 27 (1.0) / 23 (0.9). DVT only 20 (0.8) / 33 (1.3).",
        "arithmetic": "Fatal PE or PE not ruled out: 1 + 11 = 12 vs 2 + 13 = 15."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.804 (PDF p.6), Table 2, safety",
        "quote": "No. of patients 2676 / 2689. Major bleeding 15 (0.6) / 49 (1.8); 0.31 (0.17–0.55); <0.001. Nonfatal major bleeding at a critical site 4 (0.1) / 14 (0.5). Intracranial 3 (0.1) / 6 (0.2). Gastrointestinal bleeding 7 (0.3) / 18 (0.7)."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main p.805 (PDF p.7), Table 2 (continued)",
        "quote": "Clinically relevant nonmajor bleeding 103 (3.8) / 215 (8.0); 0.48 (0.38–0.60). Major bleeding or clinically relevant nonmajor bleeding 115 (4.3) / 261 (9.7); 0.44 (0.36–0.55); <0.001. Death during intended treatment period 41/2676 (1.5) / 52/2689 (1.9); 0.79 (0.53–1.19). VTE, VTE-related death, or major bleeding 73/2609 (2.8) / 118/2635 (4.5); 0.62 (0.47–0.83); 0.001. Any bleeding event 415/2676 (15.5) / 695/2689 (25.8)."
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main p.806 (PDF p.8), Results, Clinical Outcomes",
        "quote": "Major bleeding occurred in 15 of 2676 patients (0.6%) in the apixaban group and in 49 of 2689 (1.8%) in the conventional-therapy group, for a relative risk of 0.31 (95% CI, 0.17 to 0.55; P<0.001 for superiority). The difference in risk was −1.1 percentage points (95% CI, −1.7 to −0.6)."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main p.806 (PDF p.8), Results, Clinical Outcomes",
        "quote": "Among patients who had deep-vein thrombosis at enrollment, the primary efficacy outcome occurred in 38 of 1698 patients (2.2%) in the apixaban group and in 47 of 1736 (2.7%) in the conventional-therapy group (relative risk, 0.83; 95% CI, 0.54 to 1.26 ...). Among patients who had pulmonary embolism at enrollment, the primary efficacy outcome occurred in 21 of 900 patients (2.3%) in the apixaban group and in 23 of 886 (2.6%) in the conventional-therapy group (relative risk, 0.90; 95% CI, 0.50 to 1.61 ...)."
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main p.807 (PDF p.9), Discussion",
        "quote": "Even for study centers where the mean time in the therapeutic range with warfarin exceeded 68%, the efficacy and the reduction in major bleeding with apixaban were consistent with the overall findings.",
        "note": "Underlying data are in Supplementary Appendix Figure S2."
      },
      {
        "id": "N1",
        "doc": "arithmetic",
        "locus": "Derived from Table 2 (Main pp.804–805, PDF pp.6–7)",
        "quote": "Major bleeding 15 (0.6) / 49 (1.8). Major bleeding or clinically relevant nonmajor bleeding 115 (4.3) / 261 (9.7).",
        "arithmetic": "Major bleeding: 1.8 − 0.6 = 1.2 percentage points; 100/1.2 = 83.3 (about 83). Major or CRNM bleeding: 9.7 − 4.3 = 5.4; 100/5.4 = 18.5 (about 19). Crude proportions over 6 months."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main p.801 (PDF p.3), Randomization and Study Treatment",
        "quote": "Patients assigned to the apixaban group received 10 mg of apixaban twice daily for the first 7 days, followed by 5 mg twice daily for 6 months. Patients assigned to the conventional-therapy group received enoxaparin at a dose of 1 mg per kilogram of body weight every 12 hours for at least 5 days and warfarin begun concomitantly and continued for 6 months. The warfarin dose was adjusted to maintain the international normalized ratio (INR) between 2.0 and 3.0. Enoxaparin or placebo was discontinued when a blinded INR of 2.0 or more was achieved. The study used blinded INR monitoring with a point-of-care device that generated an encrypted code for INR results ... received either an actual INR value (for patients assigned to warfarin) or a sham INR value (for patients receiving apixaban)."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Highlights (Dosage and Administration, 2.1)",
        "quote": "Treatment of DVT and PE: The recommended dose is 10 mg taken orally twice daily for 7 days, followed by 5 mg taken orally twice daily. (2.1) Reduction in the risk of recurrent DVT and PE following initial therapy: The recommended dose is 2.5 mg taken orally twice daily. (2.1)"
      },
      {
        "id": "L2",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Section 8.6",
        "quote": "Prophylaxis of Deep Vein Thrombosis Following Hip or Knee Replacement Surgery, and Treatment of DVT and PE and Reduction in the Risk of Recurrence of DVT and PE: No dose adjustment is recommended for patients with renal impairment, including those with ESRD on dialysis ... Clinical efficacy and safety studies with ELIQUIS did not enroll patients with ESRD on dialysis or patients with a CrCl <15 mL/min ..."
      },
      {
        "id": "L3",
        "doc": "main",
        "locus": "Main p.807 (PDF p.9), Discussion",
        "quote": "However, additional information is needed about the efficacy and safety of apixaban in patients with cancer, low body weight, or a creatinine clearance of less than 50 ml per minute."
      },
      {
        "id": "T1",
        "doc": "main",
        "locus": "Main p.806 (PDF p.8), Results, Treatment",
        "quote": "In the conventional-therapy group, the median duration of enoxaparin treatment was 6.5 days (interquartile range, 5.0 to 8.0). The INR was in the therapeutic range (2.0 to 3.0) 61% of the time, was above 3.0 for 16% of the time, and was below 2.0 for 23% of the time. In the apixaban group, adherence to therapy was 80% or more in 96% of the patients."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.806 (PDF p.8), Results, Patients",
        "quote": "From August 2008 through August 2012, a total of 5400 patients were enrolled at 358 centers in 28 countries (Fig. 1)."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main p.801 (PDF p.3), Figure 1",
        "quote": "5400 Patients underwent randomization. 2691 Were assigned to receive apixaban; 2704 Were assigned to receive conventional therapy. 3 / 2 Were excluded from analysis owing to absent source documentation. 2676 / 2689 Were included in the safety analysis. 377 / 413 Discontinued study treatment prematurely; 14 / 14 Were lost to follow-up. All five patients who were excluded from all the analyses owing to absent source documentation were enrolled at the same center.",
        "arithmetic": "3 + 2 = 5 excluded."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main pp.804–805 (PDF pp.6–7), Statistical Analysis",
        "quote": "The criteria for noninferiority required that the upper limits of the 95% confidence intervals were below prespecified margins for both the relative risk (<1.80) and the risk difference (<3.5 percentage points). The noninferiority margin for a relative risk of 1.8 required that apixaban preserve at least 70% of the relative reduction in the risk of recurrent venous thromboembolism associated with conventional therapy. If noninferiority was shown, testing for superiority was to be performed according to a prespecified hierarchy of outcomes: major bleeding (primary safety outcome), followed by recurrent venous thromboembolism or death related to venous thromboembolism ... All efficacy analyses included data for patients in the intention-to-treat population for whom the outcome status at 6 months was documented. ... All safety analyses included data obtained from patients during study treatment, defined as the time from the administration of the first dose until 48 hours after the last dose was administered. ... The time in the therapeutic range was calculated with the use of standard methods beginning on day 15 of therapy and was corrected for planned interruptions of therapy."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.800 (PDF p.2), Study Design and Oversight; p.807 (PDF p.9)",
        "quote": "In this randomized, double-blind trial ... The trial was sponsored by Bristol-Myers Squibb and Pfizer. The steering committee, consisting of academic authors and authors who were employees of Pfizer, had final responsibility for the study design, oversight, and data verification and analyses. ... The sponsors collected and maintained the data; the academic authors had full access to the data through the sponsors. An independent committee, whose members were unaware of the study-group assignments, adjudicated the qualifying diagnosis, the anatomical extent of the initial deep-vein thrombosis or pulmonary embolism, and all suspected outcomes. Supported by Pfizer and Bristol-Myers Squibb."
      }
    ]
  },
  "hokusai-vte": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 55.7 vs 55.9 years; 75 or older 13.6% vs 13.2%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Men",
          "value": "57.3% vs 57.2%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Index event",
          "value": "DVT only 59.9% vs 59.5%; PE 40.1% vs 40.5%.",
          "src": [
            "E1"
          ]
        },
        {
          "label": "Got the 30 mg dose (or its placebo)",
          "value": "17.8% vs 17.4%; weight 60 kg or less 12.7% vs 12.6%; CrCl 30 to 50 mL/min 6.5% vs 6.6%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Severity",
          "value": "Extensive DVT 41.9% vs 42.8%; extensive PE 45.0% vs 46.6%; NT-proBNP 500 pg/mL or higher in 27.5% vs 29.0% of PE patients.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Cause",
          "value": "Unprovoked 65.9% vs 65.4%; temporary risk factor 27.5% vs 27.7%; cancer 9.2% vs 9.5%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Previous VTE",
          "value": "19.0% vs 17.9%.",
          "src": [
            "A1"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "Edoxaban",
            "Warfarin"
          ],
          "unit": "no. (%); efficacy over the 12-month overall study period, bleeding on treatment",
          "comparisons": [
            "Edoxaban vs warfarin"
          ],
          "rows": [
            {
              "label": "Recurrent VTE, on-treatment period",
              "values": [
                "66 (1.6)",
                "80 (1.9)"
              ],
              "effects": [
                "HR 0.82 (95% CI 0.60–1.14)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "DVT alone (first recurrence)",
              "values": [
                "57 (1.4)",
                "63 (1.5)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Nonfatal PE with or without DVT",
              "values": [
                "49 (1.2)",
                "59 (1.4)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Fatal PE or death where PE not ruled out",
              "values": [
                "24",
                "24"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major bleeding",
              "values": [
                "56 (1.4)",
                "66 (1.6)"
              ],
              "effects": [
                "HR 0.84 (95% CI 0.59–1.21); P=0.35"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Fatal bleeding",
              "values": [
                "2 (<0.1)",
                "10 (0.2)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Intracranial bleeding (fatal plus nonfatal critical site)",
              "values": [
                "5",
                "18"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Clinically relevant nonmajor bleeding",
              "values": [
                "298 (7.2)",
                "368 (8.9)"
              ],
              "effects": [
                "HR 0.80 (95% CI 0.68–0.93); P=0.004"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Any bleeding",
              "values": [
                "895 (21.7)",
                "1056 (25.6)"
              ],
              "effects": [
                "HR 0.82 (95% CI 0.75–0.90); P<0.001"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Net clinical benefit (recurrent VTE or major bleeding), on treatment",
              "values": [
                "120 (2.9)",
                "144 (3.5)"
              ],
              "effects": [
                "HR 0.83 (95% CI 0.65–1.06); P=0.14"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Death, overall study period",
              "values": [
                "132 (3.2)",
                "126 (3.1)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E3"
              ]
            }
          ],
          "note": "All rows use the modified intention-to-treat population (4118 vs 4122). The on-treatment period is time on study drug plus 3 days after it stopped or was interrupted. Clinically relevant bleeding risk difference −1.8 percentage points (95% CI −3.04 to −0.53).",
          "noteSrc": [
            "E1",
            "E2",
            "E4"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "PE with NT-proBNP 500 pg/mL or higher",
          "text": "Recurrent VTE 15 of 454 (3.3%) vs 30 of 484 (6.2%); HR 0.52 (95% CI 0.28–0.98). With CT-defined right ventricular dysfunction, HR 0.42 (95% CI 0.15–1.20).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Index PE vs index DVT",
          "text": "PE: 2.8% vs 3.9% (HR 0.73; 95% CI 0.50–1.06). DVT: 3.4% vs 3.3% (HR 1.02; 95% CI 0.75–1.38).",
          "src": [
            "E1"
          ]
        },
        {
          "label": "Patients who qualified for 30 mg",
          "text": "Recurrent VTE 3.0% vs 4.2% (HR 0.73; 95% CI 0.42–1.26); clinically relevant bleeding 7.9% vs 12.8% (HR 0.62; 95% CI 0.44–0.86); major bleeding 1.5% vs 3.1% (HR 0.50; 95% CI 0.24–1.03).",
          "src": [
            "S1",
            "S2"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Major or clinically relevant nonmajor bleeding avoided",
          "value": "About 56 patients treated with edoxaban instead of warfarin per clinically relevant bleed avoided, using the paper's risk difference of 1.8 percentage points.",
          "src": [
            "N1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Open-label enoxaparin or unfractionated heparin for at least 5 days (median 7 days after randomization), then edoxaban 60 mg once daily, or 30 mg once daily with CrCl 30 to 50 mL/min, weight 60 kg or less, or a potent P-glycoprotein inhibitor; treatment lasted 3 to 12 months at the physician's choice.",
          "src": [
            "D1",
            "T1"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The SAVAYSA label lists 60 mg once daily after 5 to 10 days of a parenteral anticoagulant for DVT and PE, and 30 mg once daily with CrCl 15 to 50 mL/min, weight 60 kg or less, or certain P-gp inhibitors. The label's renal floor (CrCl 15) is lower than the trial's exclusion (CrCl below 30).",
          "src": [
            "L1",
            "A2"
          ]
        }
      ],
      "ttr": {
        "text": "INR 2.0–3.0 for 63.5% of the time (above 3.0 for 17.6%, below 2.0 for 18.9%), excluding the heparin lead-in and corrected for planned interruptions; the authors compare this with 40 to 50% in practice registries.",
        "src": [
          "T1",
          "T2"
        ]
      },
      "conduct": [
        {
          "label": "Enrollment",
          "value": "8292 patients at 439 centers in 37 countries, January 2010 to October 2012; 25 vs 27 who took no study drug were excluded from analysis.",
          "src": [
            "T1",
            "C2"
          ]
        },
        {
          "label": "Blinding",
          "value": "Double-blind, double-dummy oral phase with sham INRs; open-label heparin lead-in; blinded central adjudication.",
          "src": [
            "D1",
            "F1"
          ]
        },
        {
          "label": "Follow-up",
          "value": "12 months for everyone regardless of treatment length (or study closure); 40% were treated for 12 months. Lost to follow-up 7 vs 4.",
          "src": [
            "T1",
            "C1",
            "C2"
          ]
        },
        {
          "label": "Noninferiority margin",
          "value": "Upper 95% CI of the hazard ratio below 1.5, retaining at least 70% of warfarin's effect; 220 events targeted.",
          "src": [
            "C1"
          ]
        }
      ],
      "funding": {
        "text": "Daiichi Sankyo. A coordinating committee with the sponsor designed and oversaw the study, and the sponsor collected and held the data; the writing committee wrote all drafts and verified the data.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "The authors note the heparin lead-in, rather than a single-drug start, may be considered a limitation, while arguing it helped enroll more severe VTE.",
          "src": [
            "L2"
          ]
        },
        {
          "text": "Major bleeding alone did not differ significantly (P=0.35), although fatal and intracranial bleeds were fewer.",
          "src": [
            "E2",
            "L3"
          ]
        },
        {
          "text": "CrCl below 30 mL/min and cancer planned for long-term LMWH were exclusions.",
          "src": [
            "A2"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.1410 (PDF p.5), Table 1, all patients (and DVT-only / PE columns for extent and NT-proBNP)",
        "quote": "Edoxaban (N=4118) / Warfarin (N=4122). Mean age — yr 55.7±16.3 / 55.9±16.2. ≥75 yr 560 (13.6) / 544 (13.2). Male sex 2360 (57.3) / 2356 (57.2). Weight ≤60 kg 524 (12.7) / 519 (12.6). Creatinine clearance ≥30 to ≤50 ml/min 268 (6.5) / 273 (6.6). Patients receiving 30 mg of edoxaban at randomization 733 (17.8) / 719 (17.4). DVT only, Extensive 1035 (41.9) / 1049 (42.8). PE, Extensive 743 (45.0) / 778 (46.6). PE, Patients with level ≥500 pg/ml 454 (27.5) / 484 (29.0). Unprovoked 2713 (65.9) / 2697 (65.4). Temporary risk factor 1132 (27.5) / 1140 (27.7). Cancer 378 (9.2) / 393 (9.5). Previous VTE 784 (19.0) / 736 (17.9).",
        "note": "The Abstract (p.1406) and the Table 1 footnote (p.1410) say 'below 60 kg'. Methods (p.1407), the Table 1 row label (≤60 kg), the protocol (§3.1.1, p.42 of 128, PDF p.45: 'low body weight ≤ 60 Kg') and the SAVAYSA label §2.2 say 60 kg or less. The visible text follows Methods, the protocol and the label."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main p.1407 (PDF p.2), Patients",
        "quote": "Patients were excluded if they had contraindications to heparin or warfarin, had received treatment for more than 48 hours with therapeutic doses of heparin, had received more than one dose of a vitamin K antagonist, had cancer for which long-term treatment with low-molecular-weight heparin was anticipated, had another indication for warfarin therapy, continued to receive treatment with aspirin at a dose of more than 100 mg daily or dual antiplatelet therapy, or had creatinine clearance of less than 30 ml per minute."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.1411 (PDF p.6), Table 2, primary efficacy outcome",
        "quote": "Event during overall study period 130/4118 (3.2) / 146/4122 (3.5); 0.89 (0.70–1.13). Fatal PE 4/4118 (0.1) / 3/4122 (0.1). Death, with PE not ruled out 20/4118 (0.5) / 21/4122 (0.5). Nonfatal PE with or without DVT 49/4118 (1.2) / 59/4122 (1.4). DVT alone 57/4118 (1.4) / 63/4122 (1.5). Event during on-treatment period 66/4118 (1.6) / 80/4122 (1.9); 0.82 (0.60–1.14). Patients with index DVT 2468/4118 (59.9) / 2453/4122 (59.5); overall study period 83/2468 (3.4) / 81/2453 (3.3); 1.02 (0.75–1.38). Patients with index PE 1650/4118 (40.1) / 1669/4122 (40.5); overall study period 47/1650 (2.8) / 65/1669 (3.9); 0.73 (0.50–1.06).",
        "arithmetic": "Fatal PE or PE not ruled out: 4 + 20 = 24 vs 3 + 21 = 24."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.1411 (PDF p.6), Table 2, safety outcome during on-treatment period",
        "quote": "First major or clinically relevant nonmajor bleeding 349 (8.5) / 423 (10.3); 0.81 (0.71–0.94); 0.004. Major bleeding 56 (1.4) / 66 (1.6); 0.84 (0.59–1.21); 0.35. Fatal 2 (<0.1) / 10 (0.2); Fatal intracranial 0 / 6 (0.1). Nonfatal in critical site, Intracranial 5 (0.1) / 12 (0.3). Clinically relevant nonmajor bleeding 298 (7.2) / 368 (8.9); 0.80 (0.68–0.93); 0.004. Any bleeding 895 (21.7) / 1056 (25.6); 0.82 (0.75–0.90); <0.001. Footnote: the on-treatment period included the time during which the patients were receiving the study drug or within 3 days after the study drug was stopped or interrupted.",
        "arithmetic": "Intracranial bleeding: 0 fatal + 5 nonfatal = 5 vs 6 + 12 = 18."
      },
      {
        "id": "E3",
        "doc": "supp",
        "locus": "Supplementary Appendix p.24 (PDF p.25), Table S3",
        "quote": "Edoxaban (n=4118) / Warfarin (n=4122). Overall study period: Death 132 (3.2) / 126 (3.1). On-treatment period: Net clinical Benefit (VTE+MB) 120 (2.9) / 144 (3.5); 0.83 (0.65-1.06); 0.14 (for superiority)."
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main p.1412 (PDF p.7), Results, Bleeding Outcomes",
        "quote": "Clinically relevant bleeding (major or nonmajor) occurred in 349 of 4118 patients (8.5%) in the edoxaban group and in 423 of 4122 patients (10.3%) in the warfarin group (hazard ratio, 0.81; 95% CI, 0.71 to 0.94; P=0.004 for superiority). The difference in risk (edoxaban minus warfarin) was −1.8 percentage points (95% CI, −3.04 to −0.53)."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main pp.1410–1412 (PDF pp.5–7), Results, Recurrent Venous Thromboembolism",
        "quote": "Among patients with pulmonary embolism and evidence of right ventricular dysfunction (NT-proBNP level of ≥500 pg per milliliter), recurrent venous thromboembolism occurred in 15 of 454 patients (3.3%) in the edoxaban group and in 30 of 484 patients (6.2%) in the warfarin group (hazard ratio, 0.52; 95% CI, 0.28 to 0.98). Similar results were observed among patients with right ventricular dysfunction as assessed by means of computed tomography (hazard ratio, 0.42; 95% CI, 0.15 to 1.20). Among patients who qualified for the 30-mg dose of edoxaban, recurrent venous thromboembolism occurred in 22 of 733 patients (3.0%) receiving edoxaban, as compared with 30 of the 719 patients (4.2%) receiving warfarin (hazard ratio, 0.73; 95% CI, 0.42 to 1.26)."
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main p.1412 (PDF p.7), Results, Bleeding Outcomes",
        "quote": "Among patients who qualified for the 30-mg dose of edoxaban, clinically relevant bleeding occurred in 58 of 733 patients (7.9%) who received edoxaban, and in 92 of the 719 patients (12.8%) who received warfarin (hazard ratio, 0.62; 95% CI, 0.44 to 0.86). Major bleeding occurred in 11 patients (1.5%) in the edoxaban group and in 22 patients (3.1%) in the warfarin group (hazard ratio, 0.50; 95% CI, 0.24 to 1.03)."
      },
      {
        "id": "N1",
        "doc": "arithmetic",
        "locus": "Derived from Results, Bleeding Outcomes (Main p.1412, PDF p.7)",
        "quote": "The difference in risk (edoxaban minus warfarin) was −1.8 percentage points (95% CI, −3.04 to −0.53).",
        "arithmetic": "100/1.8 = 55.6 (about 56), over the on-treatment period (mean about 250 days on study drug, Table S2)."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main pp.1407–1408 (PDF pp.2–3), Randomization and Study Treatment",
        "quote": "All patients received initial therapy with open-label enoxaparin or unfractionated heparin for at least 5 days. Edoxaban or warfarin was administered in a double-blind, double-dummy fashion. Edoxaban (or placebo) was started after discontinuation of initial heparin. Edoxaban was administered at a dose of 60 mg orally once daily, taken with or without food, or at a dose of 30 mg once daily in patients with a creatinine clearance of 30 to 50 ml per minute or a body weight of 60 kg or less or in patients who were receiving concomitant treatment with potent P-glycoprotein inhibitors. ... All measurements were performed by means of a point-of-care device that provided an actual INR value for patients receiving warfarin and a sham INR value for patients receiving edoxaban. ... Treatment with edoxaban or warfarin was to be continued for at least 3 months in all patients and for a maximum of 12 months. The duration was determined by the treating physician."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "SAVAYSA label (DailyMed setid e77d3400-56ad-11e3-949a-0800200c9a66, v28, effective 2025-07-10), Highlights and Section 2.2",
        "quote": "2.2 Treatment of Deep Vein Thrombosis and Pulmonary Embolism: The recommended dose of SAVAYSA is 60 mg taken orally once daily following 5 to 10 days of initial therapy with a parenteral anticoagulant ... Reduce SAVAYSA dose to 30 mg once daily in patients with CrCL 15 to 50 mL/min, patients who weigh less than or equal to 60 kg, or patients who are taking certain concomitant P-gp inhibitor medications ..."
      },
      {
        "id": "L2",
        "doc": "main",
        "locus": "Main p.1413 (PDF p.8), Discussion",
        "quote": "Three recent studies focused on a single-drug approach for all treatment phases. Thus, the use of the traditional sequence of a heparin lead-in followed by an oral agent may be considered a limitation of the Hokusai-VTE study. However, given the global acceptance of, and confidence in, initial parenteral treatment, the heparin lead-in encouraged investigators to enroll a high proportion of patients with severe grades of venous thromboembolism."
      },
      {
        "id": "L3",
        "doc": "main",
        "locus": "Main p.1413 (PDF p.8), Discussion",
        "quote": "In analyses of safety, the results were consistent with respect to both major bleeding and clinically relevant nonmajor bleeding, with fewer fatal and intracranial bleeds in the edoxaban group (Table 2), although the between-group difference with respect to major bleeding did not reach statistical significance."
      },
      {
        "id": "T1",
        "doc": "main",
        "locus": "Main p.1409 (PDF p.4), Results, Patients and Treatment",
        "quote": "From January 2010 through October 2012, a total of 8292 patients were enrolled at 439 centers in 37 countries (Fig. 1). ... The median duration of heparin treatment after randomization was 7 days. ... 40% of patients were treated for 12 months. Adherence to edoxaban treatment was 80% or more in 99% of the patients in that group. Among patients receiving warfarin, the INR was in the therapeutic range for 63.5% of the time, above 3.0 for 17.6% of the time, and below 2.0 for 18.9% of the time."
      },
      {
        "id": "T2",
        "doc": "main",
        "locus": "Main pp.1409, 1414 (PDF pp.4, 9), Statistical Analysis; Discussion",
        "quote": "The time in the therapeutic INR range was calculated with the use of standard methods, with the initial heparin lead-in period not included and with correction for planned interruptions. ... This resulted in an overall time in the therapeutic range of 63.5%, which is a higher percentage of time in the therapeutic range than the 40 to 50% seen in registries of clinical practice."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main pp.1408 (PDF p.3), Surveillance and Follow-up; Statistical Analysis",
        "quote": "All patients were to be contacted at month 12. ... with an upper limit of the confidence interval for the hazard ratio of 1.5 and a two-sided alpha level of 0.05. This margin corresponds to retention of at least 70% of the treatment effect of warfarin. Assuming equal efficacy of edoxaban and warfarin, we estimated that 220 events would need to occur for the study to have 85% power ... All efficacy analyses were performed in the modified intention-to-treat population, which included all patients who underwent randomization and received at least one dose of the study drug. The primary analysis included all efficacy outcomes from randomization through the end of 12 months or study closure (overall study period), regardless of the duration of the patient's study treatment."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main p.1409 (PDF p.4), Figure 1",
        "quote": "8292 Patients underwent randomization. 4143 Were assigned to receive heparin–edoxaban; 4149 Were assigned to receive heparin–warfarin. 25 / 27 Did not receive study drug. 4118 / 4122 Were included in modified intention-to-treat and safety analyses. Lost to follow-up 7 / 4."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.1407 (PDF p.2), Study Oversight; p.1414 (PDF p.9)",
        "quote": "In this randomized, double-blind trial ... A coordinating committee in collaboration with the sponsor (Daiichi Sankyo) was responsible for the design and oversight of the study and for developing the protocol. ... The sponsor was responsible for the collection and maintenance of the data. An independent committee, whose members were unaware of the study-group assignments, adjudicated all suspected outcomes ... The members of the writing committee wrote all drafts of the manuscript ... verified the data, and vouch for the completeness of the data. Supported by Daiichi-Sankyo."
      }
    ]
  },
  "amplify-ext": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 56.6 (2.5 mg), 56.4 (5 mg) and 57.1 (placebo) years.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Men",
          "value": "58.0%, 57.7% and 56.5%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Index event",
          "value": "PE 35.2%, 35.2% and 33.5%; the rest DVT.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Unprovoked VTE",
          "value": "93.2%, 90.7% and 91.1%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "Above 80 mL/min in 70.8%, 71.3% and 68.0%; above 30 to 50 mL/min in 5.6%, 5.0% and 5.3%. Creatinine above 2.5 mg/dL or CrCl below 25 mL/min was an exclusion.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Weight 60 kg or less",
          "value": "6.9%, 7.3% and 5.8%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Previous DVT or PE",
          "value": "11.8%, 14.5% and 11.9%; active cancer 1.8%, 1.1% and 2.2%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Antiplatelet use",
          "value": "14.3%, 11.8% and 13.0% (aspirin above 165 mg daily and dual antiplatelet therapy were prohibited).",
          "src": [
            "A1",
            "D1"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "Apixaban 2.5 mg",
            "Apixaban 5 mg",
            "Placebo"
          ],
          "unit": "no. (%) over the 12-month active study period",
          "comparisons": [
            "2.5 mg vs placebo",
            "5 mg vs placebo"
          ],
          "rows": [
            {
              "label": "Recurrent VTE or death from any cause (primary)",
              "values": [
                "32 (3.8)",
                "34 (4.2)",
                "96 (11.6)"
              ],
              "effects": [
                "RR 0.33 (95% CI 0.22–0.48)",
                "RR 0.36 (95% CI 0.25–0.53)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Recurrent VTE or VTE-related death",
              "values": [
                "14 (1.7)",
                "14 (1.7)",
                "73 (8.8)"
              ],
              "effects": [
                "RR 0.19 (95% CI 0.11–0.33)",
                "RR 0.20 (95% CI 0.11–0.34)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Non-VTE cardiovascular death, MI or stroke",
              "values": [
                "4 (0.5)",
                "5 (0.6)",
                "11 (1.3)"
              ],
              "effects": [
                "RR 0.36 (95% CI 0.11–1.12)",
                "RR 0.47 (95% CI 0.16–1.33)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major bleeding",
              "values": [
                "2 (0.2)",
                "1 (0.1)",
                "4 (0.5)"
              ],
              "effects": [
                "RR 0.49 (95% CI 0.09–2.64)",
                "RR 0.25 (95% CI 0.03–2.24)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Clinically relevant nonmajor bleeding",
              "values": [
                "25 (3.0)",
                "34 (4.2)",
                "19 (2.3)"
              ],
              "effects": [
                "RR 1.29 (95% CI 0.72–2.33)",
                "RR 1.82 (95% CI 1.05–3.18)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major or clinically relevant nonmajor bleeding",
              "values": [
                "27 (3.2)",
                "35 (4.3)",
                "22 (2.7)"
              ],
              "effects": [
                "RR 1.20 (95% CI 0.69–2.10)",
                "RR 1.62 (95% CI 0.96–2.73)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Net clinical benefit composite (VTE, VTE death, MI, stroke, CV death or major bleeding)",
              "values": [
                "20 (2.4)",
                "20 (2.5)",
                "86 (10.4)"
              ],
              "effects": [
                "RR 0.23 (95% CI 0.14–0.37)",
                "RR 0.24 (95% CI 0.15–0.38)"
              ],
              "src": [
                "E1"
              ]
            }
          ],
          "note": "Efficacy uses the intention-to-treat population (840, 813 and 829); for the primary outcome only, patients lost to follow-up (13, 20 and 19) were counted as events. Bleeding uses treated patients from the first dose to 48 hours after the last. Death from any cause: 0.8%, 0.5% and 1.7%. 2.5 mg vs 5 mg for recurrent VTE or VTE-related death: RR 0.97 (95% CI 0.46–2.02).",
          "noteSrc": [
            "E1",
            "E2",
            "C3"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Index PE",
          "text": "Recurrent VTE or VTE-related death 8/296 (2.5 mg), 4/286 (5 mg) and 21/278 (placebo).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Age 75 or older",
          "text": "4/111, 1/109 and 11/109.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Moderate or severe renal impairment",
          "text": "2/48, 0/44 and 5/46. The paper calls subgroup results consistent with the overall effect.",
          "src": [
            "S1",
            "S2"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Paper's estimate",
          "value": "About 14 patients treated for 1 year to prevent one recurrent VTE (fatal or nonfatal), and about 200 treated to cause one major or clinically relevant nonmajor bleed.",
          "src": [
            "N1"
          ]
        },
        {
          "label": "From Table 2, recurrent VTE or VTE-related death",
          "value": "About 14 per year with either dose (crude 8.8% minus 1.7%).",
          "src": [
            "N2"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Apixaban 2.5 mg or 5 mg twice daily, or placebo, for 12 months, started about 7 days after the last dose of prior anticoagulant (INR 2.0 or lower if on a VKA) in patients who had completed 6 to 12 months of treatment and for whom continuing was uncertain.",
          "src": [
            "D1",
            "E2"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The ELIQUIS label lists 2.5 mg twice daily after at least 6 months of treatment for DVT or PE to reduce recurrence; the trial's 5 mg arm (twice daily) is not the labeled extended dose. The label notes that AMPLIFY-EXT excluded patients with multiple episodes of unprovoked DVT or PE.",
          "src": [
            "L1",
            "L2",
            "D1"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Enrollment",
          "value": "2486 patients at 328 sites in 28 countries, May 2008 to July 2011; 4 excluded for missing source documents, leaving 2482.",
          "src": [
            "C1",
            "E2"
          ]
        },
        {
          "label": "Design",
          "value": "Double-blind, placebo-controlled, 1:1:1, stratified by index event and prior AMPLIFY participation; blinded central adjudication.",
          "src": [
            "D1",
            "F1"
          ]
        },
        {
          "label": "Stopped study drug early",
          "value": "114 (2.5 mg), 129 (5 mg) and 188 (placebo) patients.",
          "src": [
            "C2"
          ]
        },
        {
          "label": "Statistics",
          "value": "Superiority of each dose vs placebo, Hochberg multiple-testing method; 810 per group planned for 90% power.",
          "src": [
            "C3"
          ]
        }
      ],
      "funding": {
        "text": "Bristol-Myers Squibb and Pfizer sponsored the trial and held the data; the steering committee included academic and sponsor authors.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "The authors note that only 15% were older than 75 and few weighed under 60 kg or had moderate or severe renal impairment, and call for more bleeding data in these groups.",
          "src": [
            "L3"
          ]
        },
        {
          "text": "Placebo comparator, justified by the authors by prior 6 to 12 months of treatment and required equipoise; patients needing ongoing anticoagulation were excluded.",
          "src": [
            "L4"
          ]
        },
        {
          "text": "Clinically relevant nonmajor bleeding was higher with 5 mg than placebo (RR 1.82; 95% CI 1.05–3.18).",
          "src": [
            "E1"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.702 (PDF p.4), Table 1",
        "quote": "Apixaban 2.5 mg (N=840) / Apixaban 5 mg (N=813) / Placebo (N=829). Age — yr 56.6±15.3 / 56.4±15.6 / 57.1±15.2. Male sex 487 (58.0) / 469 (57.7) / 468 (56.5). Weight ≤60 kg 58 (6.9) / 59 (7.3) / 48 (5.8). Creatinine clearance >30 to ≤50 ml/min 47 (5.6) / 41 (5.0) / 44 (5.3); >80 ml/min 595 (70.8) / 580 (71.3) / 564 (68.0). Pulmonary embolism 296 (35.2) / 286 (35.2) / 278 (33.5). Unprovoked 783 (93.2) / 737 (90.7) / 755 (91.1). Active cancer 15 (1.8) / 9 (1.1) / 18 (2.2). Previous deep-vein thrombosis or pulmonary embolism 99 (11.8) / 118 (14.5) / 99 (11.9). Use of antiplatelet agents 120 (14.3) / 96 (11.8) / 107 (13.0)."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main p.701 (PDF p.3), Patients",
        "quote": "Additional ineligibility criteria included ... a serum creatinine level of more than 2.5 mg per deciliter (221 μmol per liter) or a calculated creatinine clearance of less than 25 ml per minute."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.704 (PDF p.6), Table 2",
        "quote": "Apixaban 2.5 mg (N=840) / Apixaban 5 mg (N=813) / Placebo (N=829); RR 2.5 mg vs placebo; RR 5 mg vs placebo; RR 2.5 mg vs 5 mg. Recurrent VTE or death from any cause — primary efficacy outcome 32 (3.8) / 34 (4.2) / 96 (11.6); 0.33 (0.22–0.48); 0.36 (0.25–0.53); NA. Recurrent VTE or VTE-related death 14 (1.7) / 14 (1.7) / 73 (8.8); 0.19 (0.11–0.33); 0.20 (0.11–0.34); 0.97 (0.46–2.02). Non–VTE-related cardiovascular death, myocardial infarction, or stroke 4 (0.5) / 5 (0.6) / 11 (1.3); 0.36 (0.11–1.12); 0.47 (0.16–1.33). Major bleeding 2 (0.2) / 1 (0.1) / 4 (0.5); 0.49 (0.09–2.64); 0.25 (0.03–2.24). Clinically relevant nonmajor bleeding 25 (3.0) / 34 (4.2) / 19 (2.3); 1.29 (0.72–2.33); 1.82 (1.05–3.18). Major or clinically relevant nonmajor bleeding 27 (3.2) / 35 (4.3) / 22 (2.7); 1.20 (0.69–2.10); 1.62 (0.96–2.73). VTE, VTE-related death, myocardial infarction, stroke, cardiovascular disease–related death, or major bleeding 20 (2.4) / 20 (2.5) / 86 (10.4); 0.23 (0.14–0.37); 0.24 (0.15–0.38). Footnote: In the 2.5-mg apixaban group, 13 patients who were lost to follow-up were classified as having had a primary outcome event; in the 5-mg apixaban group, 20 ...; and in the placebo group, 19."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.699 (PDF p.1), Abstract; p.703 (PDF p.5), Results; p.706 (PDF p.8)",
        "quote": "We compared two doses of apixaban (2.5 mg and 5 mg, twice daily) with placebo in patients with venous thromboembolism who had completed 6 to 12 months of anticoagulation therapy and for whom there was clinical equipoise regarding the continuation or cessation of anticoagulation therapy. The study drugs were administered for 12 months. A total of 2486 patients underwent randomization, of whom 2482 were included in the intention-to-treat analyses. ... The rate of death from any cause was 1.7% in the placebo group, as compared with 0.8% and 0.5% in the 2.5-mg and 5-mg apixaban groups, respectively."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main p.707 (PDF p.9), Figure 3 (recurrent VTE or VTE-related death by prespecified subgroup)",
        "quote": "No. of events / no. of patients. PE (with or without DVT): Apixaban 2.5 mg 8 / 296; Apixaban 5 mg 4 / 286; Placebo 21 / 278. Age ≥75 yr: 4 / 111; 1 / 109; 11 / 109. Level of renal impairment, Severe or moderate: 2 / 48; 0 / 44; 5 / 46.",
        "note": "Figure relative-risk values are graphic only; counts are printed text."
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main p.706 (PDF p.8), Results, Other Outcomes",
        "quote": "Results of prespecified subgroup analyses of the efficacy outcomes (Fig. 3, and Fig. S1 in the Supplementary Appendix) and the bleeding outcomes (Fig. S2 in the Supplementary Appendix) were consistent with the observed overall treatment effects."
      },
      {
        "id": "N1",
        "doc": "main",
        "locus": "Main p.706 (PDF p.8), Discussion",
        "quote": "The number of patients who would need to be treated to prevent one episode of recurrent venous thromboembolism (fatal or nonfatal) during the 1-year active study period was only 14, whereas the number needed for treatment to cause one episode of major or clinically relevant nonmajor bleeding was 200."
      },
      {
        "id": "N2",
        "doc": "arithmetic",
        "locus": "Derived from Table 2 (Main p.704, PDF p.6)",
        "quote": "Recurrent VTE or VTE-related death 14 (1.7) / 14 (1.7) / 73 (8.8).",
        "arithmetic": "8.8 − 1.7 = 7.1 percentage points; 100/7.1 = 14.1 (about 14) over 12 months, for each dose. Crude proportions."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main p.701 (PDF p.3), Randomization",
        "quote": "Randomization was performed with the use of an interactive voice-response system and was stratified according to the initial diagnosis (deep-vein thrombosis or pulmonary embolism) and participation or no participation in the AMPLIFY trial. Patients were enrolled within approximately 7 days after they received the last dose of prior anticoagulant therapy and, if they were receiving a vitamin K antagonist, when the international normalized ratio was 2.0 or lower. Patients were assigned, in a 1:1:1 ratio, to receive 2.5 mg of apixaban, 5 mg of apixaban, or placebo, all given twice daily. The intended duration of administration of the study drug was 12 months. During the course of the trial, dual antiplatelet therapy, aspirin at a dose higher than 165 mg daily, and potent inhibitors of cytochrome P-450 3A4 and P-glycoprotein were prohibited."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Highlights (Dosage and Administration, 2.1) and Section 2.1",
        "quote": "Reduction in the risk of recurrent DVT and PE following initial therapy: The recommended dose is 2.5 mg taken orally twice daily. (2.1) Section 2.1: The recommended dose of ELIQUIS is 2.5 mg taken orally twice daily after at least 6 months of treatment for DVT or PE ..."
      },
      {
        "id": "L2",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Section 14.3",
        "quote": "The AMPLIFY-EXT study enrolled patients with either an unprovoked DVT or PE at baseline (approximately 92%) or patients with a provoked baseline event and one additional risk factor for recurrence (approximately 8%). However, patients who had experienced multiple episodes of unprovoked DVT or PE were excluded from the AMPLIFY-EXT study."
      },
      {
        "id": "L3",
        "doc": "main",
        "locus": "Main p.706 (PDF p.8), Discussion",
        "quote": "It should be noted, however, that only 15% of the patients in this study were older than 75 years of age and few had a body weight below 60 kg or moderate or severe renal impairment. Consequently, more data are needed to better determine the benefit-to-risk profile of apixaban with respect to bleeding in such patients."
      },
      {
        "id": "L4",
        "doc": "main",
        "locus": "Main p.706 (PDF p.8), Discussion",
        "quote": "Although the inclusion of a placebo group could be criticized, patients who were enrolled in the trial had already received anticoagulation therapy for 6 to 12 months, and the entry criteria mandated clinical equipoise regarding the continuation or cessation of therapy. Furthermore, patients who required continued anticoagulation, such as those with atrial fibrillation or the antiphospholipid syndrome, were excluded."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.703 (PDF p.5), Results, Patients",
        "quote": "From May 2008 through July 2011, a total of 2486 patients were enrolled at 328 sites in 28 countries. Two patients in the 2.5-mg apixaban group and 2 patients in the 5-mg apixaban group were excluded from all the analyses because verifiable source documentation was lacking for them.",
        "arithmetic": "2 + 2 = 4 excluded; 2486 − 4 = 2482."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main p.703 (PDF p.5), Figure 1",
        "quote": "Apixaban 2.5 mg: 114 Prematurely discontinued study treatment. Apixaban 5 mg: 129 Prematurely discontinued study treatment. Placebo: 188 Prematurely discontinued study treatment."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main pp.702–703 (PDF pp.4–5), Statistical Analysis",
        "quote": "The study was designed to test the hypothesis that each dose of apixaban would be superior to placebo with respect to the primary efficacy outcome. ... we calculated that we would need to enroll 810 patients in each group for the study to have 90% power to show the superiority of apixaban over placebo, at a two-sided alpha level of 0.05, with the use of the Hochberg multiple-testing method. All efficacy analyses included data from the intention-to-treat population during the 12-month active study period. All safety analyses included data from patients during the time they were receiving treatment, which was defined as the time between administration of the first dose of a study drug and 48 hours after administration of the last dose. For the primary efficacy analysis, in accordance with agreements with regulatory authorities, patients who were lost to follow-up were classified as having had a primary outcome event."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.700 (PDF p.2), Study Design and Oversight; p.707 (PDF p.9)",
        "quote": "We conducted a randomized, double-blind study comparing the efficacy and safety of two doses of apixaban with those of placebo ... The trial was sponsored by Bristol-Myers Squibb and Pfizer. The steering committee, comprising both academic and sponsor authors, had final responsibility for the design of the study ... The sponsors collected and maintained the data; the academic authors had access to the data at all times, through the sponsors. An independent committee, whose members were unaware of the study-group assignments, adjudicated the qualifying initial diagnosis ... and all suspected outcomes. Supported by Bristol-Myers Squibb and Pfizer."
      }
    ]
  },
  "einstein-choice": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 57.9 (20 mg), 58.8 (10 mg) and 58.8 (aspirin) years.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Men",
          "value": "54.4%, 55.0% and 56.9%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Index event",
          "value": "Isolated DVT 51.0%, 50.1% and 51.0%; isolated PE 34.4%, 33.8% and 32.4%; both 14.0%, 15.9% and 16.0%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Provoked vs unprovoked",
          "value": "Provoked 60.2%, 57.4% and 58.6%; unprovoked 39.8%, 42.6% and 41.4%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Previous VTE",
          "value": "17.9%, 17.5% and 17.2%; known thrombophilia 7.1%, 6.6% and 6.2%; active cancer 2.3%, 2.4% and 3.3%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "30 to below 50 mL/min in 3.6%, 4.3% and 5.6%; CrCl below 30 mL/min was an exclusion.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Weight",
          "value": "Above 90 kg in 32.5%, 32.3% and 30.6%; below 70 kg in 24.9%, 25.1% and 24.5%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Prior anticoagulation",
          "value": "6 to 12 months of a VKA or DOAC before randomization, with no interruption of more than 7 days; patients needing ongoing full-dose anticoagulation or antiplatelet therapy were excluded.",
          "src": [
            "A2"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "Rivaroxaban 20 mg",
            "Rivaroxaban 10 mg",
            "Aspirin 100 mg"
          ],
          "unit": "no. (%) over up to 12 months",
          "comparisons": [
            "20 mg vs aspirin",
            "10 mg vs aspirin"
          ],
          "rows": [
            {
              "label": "Recurrent fatal or nonfatal VTE (primary)",
              "values": [
                "17 (1.5)",
                "13 (1.2)",
                "50 (4.4)"
              ],
              "effects": [
                "HR 0.34 (95% CI 0.20–0.59); P<0.001",
                "HR 0.26 (95% CI 0.14–0.47); P<0.001"
              ],
              "src": [
                "E1",
                "E2"
              ]
            },
            {
              "label": "Fatal VTE",
              "values": [
                "2 (0.2)",
                "0",
                "2 (0.2)"
              ],
              "effects": [
                "—",
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Primary outcome, MI, ischemic stroke or systemic embolism",
              "values": [
                "19 (1.7)",
                "18 (1.6)",
                "56 (5.0)"
              ],
              "effects": [
                "HR 0.34 (95% CI 0.20–0.57)",
                "HR 0.32 (95% CI 0.19–0.54)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Death from any cause",
              "values": [
                "8 (0.7)",
                "2 (0.2)",
                "7 (0.6)"
              ],
              "effects": [
                "—",
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major bleeding",
              "values": [
                "6 (0.5)",
                "5 (0.4)",
                "3 (0.3)"
              ],
              "effects": [
                "HR 2.01 (95% CI 0.50–8.04); P=0.32",
                "HR 1.64 (95% CI 0.39–6.84); P=0.50"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Clinically relevant nonmajor bleeding",
              "values": [
                "30 (2.7)",
                "22 (2.0)",
                "20 (1.8)"
              ],
              "effects": [
                "HR 1.53 (95% CI 0.87–2.69); P=0.14",
                "HR 1.09 (95% CI 0.59–2.00); P=0.78"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Major or clinically relevant nonmajor bleeding",
              "values": [
                "36 (3.3)",
                "27 (2.4)",
                "23 (2.0)"
              ],
              "effects": [
                "HR 1.59 (95% CI 0.94–2.69); P=0.08",
                "HR 1.16 (95% CI 0.67–2.03); P=0.60"
              ],
              "src": [
                "E3"
              ]
            }
          ],
          "note": "Intention-to-treat (1107, 1127 and 1131 patients who took study drug). Efficacy counts the individual intended treatment period; bleeding counts the time on study drug plus 2 days. 20 mg vs 10 mg for recurrent VTE: HR 1.34 (95% CI 0.65–2.75); P=0.42. Hazard ratios were not given for fatal VTE or death.",
          "noteSrc": [
            "E1",
            "E3",
            "C3"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Provoked index event",
          "value": "Recurrent VTE 9/666 (1.4%) with 20 mg, 6/647 (0.9%) with 10 mg and 24/663 (3.6%) with aspirin.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Unprovoked index event",
          "value": "8/441 (1.8%), 7/480 (1.5%) and 26/468 (5.6%).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Previous VTE",
          "value": "3/198 (1.5%), 2/197 (1.0%) and 17/194 (8.8%).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Other prespecified subgroups",
          "value": "Results for recurrent VTE and for major or clinically relevant nonmajor bleeding were consistent with the overall effects (supplement Figs. S1 through S4).",
          "src": [
            "S2"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Paper's estimate",
          "value": "33 patients treated for up to 12 months with 20 mg, and 30 with 10 mg, instead of aspirin to prevent one fatal or nonfatal recurrent VTE.",
          "src": [
            "N1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Rivaroxaban 20 mg or 10 mg once daily, or aspirin 100 mg once daily, all with food and double-blind, for an intended 12 months (at least 6 months for patients randomized late). Started at least 24 hours after the last DOAC dose, or when the INR was 2.5 or lower after a VKA.",
          "src": [
            "D1"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The XARELTO label lists 10 mg once daily, with or without food, after at least 6 months of standard anticoagulant treatment to reduce the risk of recurrent DVT and/or PE in patients at continued risk, with CrCl 15 mL/min or more; the trial's 20 mg arm is not the labeled extended dose.",
          "src": [
            "L1",
            "D1"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Enrollment",
          "value": "3396 patients from 244 sites in 31 countries, March 2014 to March 2016; 31 (0.9%) who took no study drug were excluded, leaving 3365.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Design",
          "value": "Double-blind, 1:1:1 with matching placebos, stratified by index diagnosis and country; independent blinded adjudication of the index event and all suspected outcomes.",
          "src": [
            "D1",
            "C2"
          ]
        },
        {
          "label": "Stopped study drug early",
          "value": "138 (20 mg), 143 (10 mg) and 182 (aspirin) patients; lost to follow-up 3, 3 and 4.",
          "src": [
            "C4"
          ]
        },
        {
          "label": "Statistics",
          "value": "Superiority of each dose over aspirin; 80 primary events for 90% power. Enrollment was raised from 2850 to 3300 when blinded data showed fewer events than expected.",
          "src": [
            "C3"
          ]
        }
      ],
      "funding": {
        "text": "Bayer Pharmaceuticals sponsored the trial; the steering committee included academic and sponsor-employed authors, and the sponsor collected, maintained and analyzed the data.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "Patients who needed extended full-dose anticoagulation were excluded, so the trial does not show whether 10 mg is enough for them.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "Treatment lasted up to 12 months; the authors call for studies of longer treatment.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "The trial was not powered to show noninferiority of 10 mg to 20 mg; the authors call conclusions on that comparison speculative.",
          "src": [
            "LM1"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.1214 (PDF p.4), Table 1",
        "quote": "Rivaroxaban 20 mg (N = 1107) / Rivaroxaban 10 mg (N = 1127) / Aspirin 100 mg (N = 1131). Male sex 602 (54.4) / 620 (55.0) / 643 (56.9). Age Mean 57.9±14.7 / 58.8±14.7 / 58.8±14.7. Weight <70 kg 276 (24.9) / 283 (25.1) / 277 (24.5); >90 kg 360 (32.5) / 364 (32.3) / 346 (30.6). Creatinine clearance 30 to <50 ml/min 40 (3.6) / 49 (4.3) / 63 (5.6). Isolated deep-vein thrombosis 565 (51.0) / 565 (50.1) / 577 (51.0). Isolated pulmonary embolism 381 (34.4) / 381 (33.8) / 366 (32.4). Both deep-vein thrombosis and pulmonary embolism 155 (14.0) / 179 (15.9) / 181 (16.0). Provoked 666 (60.2) / 647 (57.4) / 663 (58.6). Unprovoked 441 (39.8) / 480 (42.6) / 468 (41.4). Known thrombophilia 79 (7.1) / 74 (6.6) / 70 (6.2). Previous venous thromboembolism 198 (17.9) / 197 (17.5) / 194 (17.2). Active cancer 25 (2.3) / 27 (2.4) / 37 (3.3)."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main pp.1212–1213 (PDF pp.2–3), Patients",
        "quote": "Patients were eligible for inclusion in the study if they were 18 years of age or older; had objectively confirmed, symptomatic proximal deep-vein thrombosis or pulmonary embolism; had been treated for 6 to 12 months with an anticoagulant agent, including a vitamin K antagonist or a direct oral anticoagulant agent such as dabigatran, rivaroxaban, apixaban, or edoxaban; and had not interrupted therapy for more than 7 days before randomization. Patients were ineligible if they had a contraindication to continued anticoagulant therapy or if they required extended anticoagulant therapy at therapeutic doses or antiplatelet therapy. Additional ineligibility criteria included a calculated creatinine clearance of less than 30 ml per minute"
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.1216 (PDF p.6), Table 2 (Prespecified Efficacy Outcomes)",
        "quote": "Rivaroxaban 20 mg (N = 1107) / 10 mg (N = 1127) / Aspirin 100 mg (N = 1131) / 20 mg vs. aspirin HR (95% CI) / 10 mg vs. aspirin HR (95% CI) / 20 mg vs. 10 mg HR (95% CI) / P Value. Primary efficacy outcome: Recurrent venous thromboembolism 17 (1.5) / 13 (1.2) / 50 (4.4) / 0.34 (0.20–0.59) / 0.26 (0.14–0.47) / 1.34 (0.65–2.75) / 0.42; Fatal venous thromboembolism 2 (0.2) / 0 / 2 (0.2). Other efficacy outcomes: Primary efficacy outcome, myocardial infarction, ischemic stroke, or systemic embolism 19 (1.7) / 18 (1.6) / 56 (5.0) / 0.34 (0.20–0.57) / 0.32 (0.19–0.54) / 1.08 (0.57–2.06) / 0.80. Death from any cause 8 (0.7) / 2 (0.2) / 7 (0.6)."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.1211 (PDF p.1), Abstract",
        "quote": "hazard ratio for 20 mg of rivaroxaban vs. aspirin, 0.34; 95% confidence interval [CI], 0.20 to 0.59; hazard ratio for 10 mg of rivaroxaban vs. aspirin, 0.26; 95% CI, 0.14 to 0.47; P<0.001 for both comparisons"
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main p.1220 (PDF p.10), Table 4 (Prespecified Safety Outcomes)",
        "quote": "Rivaroxaban 20 mg (N = 1107) / 10 mg (N = 1127) / Aspirin 100 mg (N = 1131) / 20 mg vs. aspirin HR (95% CI), P / 10 mg vs. aspirin HR (95% CI), P. Major bleeding 6 (0.5) / 5 (0.4) / 3 (0.3) / 2.01 (0.50–8.04), 0.32 / 1.64 (0.39–6.84), 0.50. Major or clinically relevant nonmajor bleeding 36 (3.3) / 27 (2.4) / 23 (2.0) / 1.59 (0.94–2.69), 0.08 / 1.16 (0.67–2.03), 0.60. Clinically relevant nonmajor 30 (2.7) / 22 (2.0) / 20 (1.8) / 1.53 (0.87–2.69), 0.14 / 1.09 (0.59–2.00), 0.78. Footnote: Safety outcomes were assessed in the intention-to-treat population during the period of study-drug administration plus a 2-day window."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main p.1218 (PDF p.8), Table 3 (recurrent VTE by risk profile)",
        "quote": "Rivaroxaban 20 mg / Rivaroxaban 10 mg / Aspirin 100 mg, Recurrent VTE number/total number (percent). Provoked index event 9/666 (1.4) / 6/647 (0.9) / 24/663 (3.6). Unprovoked index event 8/441 (1.8) / 7/480 (1.5) / 26/468 (5.6). History of venous thromboembolism Yes 3/198 (1.5) / 2/197 (1.0) / 17/194 (8.8)."
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main p.1218 (PDF p.8), Results, Other Outcomes",
        "quote": "In prespecified subgroup analyses of the primary efficacy outcome and the composite outcome of major and clinically relevant nonmajor bleeding, results were consistent with the overall treatment effects (Figs. S1 through S4 in the Supplementary Appendix)."
      },
      {
        "id": "N1",
        "doc": "main",
        "locus": "Main p.1221 (PDF p.11), Discussion",
        "quote": "Consequently, the number of patients who would need to be treated for up to 12 months with rivaroxaban instead of aspirin to prevent one episode of fatal or nonfatal recurrent venous thromboembolism without increasing the risk of bleeding was 33 with the 20-mg dose and 30 with the 10-mg dose."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main p.1213 (PDF p.3), Randomization",
        "quote": "Randomization with a block size of six was performed with the use of an interactive voice-response system and was stratified according to the index diagnosis (deep-vein thrombosis or pulmonary embolism) and country. Patients were enrolled at least 24 hours after they had received the last dose of a direct oral anticoagulant agent or, if they were receiving a vitamin K antagonist, when the international normalized ratio was 2.5 or lower. Patients were assigned, in a 1:1:1 ratio, to receive 20 mg of rivaroxaban, 10 mg of rivaroxaban, or 100 mg of aspirin, all given once daily with food. Rivaroxaban (20 mg and 10 mg) and matching placebo were provided as identical-appearing, immediate-release film-coated tablets, whereas aspirin and matching placebo were provided as enteric-coated tablets. The intended duration of administration of the study drug was 12 months, but patients who underwent randomization after the requisite number of primary efficacy outcomes had been reached were treated for at least 6 months."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "XARELTO label (DailyMed setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Highlights (Dosage and Administration, 2.1) and Section 2.1, Table 1",
        "quote": "Reduction in the Risk of Recurrence of DVT and/or PE in patients at continued risk for DVT and/or PE : 10 mg once daily with or without food, after at least 6 months of standard anticoagulant treatment ( 2.1 ) ... Reduction in the Risk of Recurrence of DVT and/or PE in patients at continued risk for DVT and/or PE CrCl ≥15 mL/min 10 mg once daily, after at least 6 months of standard anticoagulant treatment Take with or without food CrCl <15 mL/min Avoid Use"
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.1215 (PDF p.5), Results, Study Patients",
        "quote": "From March 2014 through March 2016, a total of 3396 patients from 244 sites in 31 countries were enrolled. After the exclusion of 31 patients (0.9%) because they did not receive any study drug, 3365 patients were included in the primary analyses."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main p.1212 (PDF p.2), Study Design and Oversight",
        "quote": "An independent committee whose members were unaware of the study-group assignments adjudicated the qualifying initial diagnosis (deep-vein thrombosis or pulmonary embolism) and all suspected outcomes that occurred during the study."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main pp.1213–1215 (PDF pp.3–5), Statistical Analysis",
        "quote": "The study was designed to test the hypothesis that each dose of rivaroxaban would be superior to aspirin with respect to the primary efficacy outcome. We determined that the occurrence of 80 primary efficacy outcome events would provide a power of 90% to show the superiority of each dose of rivaroxaban over aspirin ... we calculated that we would need to enroll 2850 patients. However, this number was increased to 3300 when review of blinded data revealed a lower-than-expected overall incidence of the primary efficacy outcome. ... Efficacy outcomes were considered during the individual intended treatment period, whereas safety outcomes were considered during the time from administration of the first dose of a study drug to 48 hours after the administration of the last dose."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main p.1215 (PDF p.5), Figure 1 (Enrollment and Outcomes)",
        "quote": "Rivaroxaban, 20 mg: 1107 Were included in intention-to-treat and safety analyses; 138 Prematurely discontinued study treatment; 3 Were lost to follow-up. Rivaroxaban, 10 mg: 1127 Were included in intention-to-treat and safety analyses; 143 Prematurely discontinued study treatment; 3 Were lost to follow-up. Aspirin, 100 mg: 1131 Were included in intention-to-treat and safety analyses; 182 Prematurely discontinued study treatment; 4 Were lost to follow-up."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.1212 (PDF p.2), Study Design and Oversight",
        "quote": "The trial was sponsored by Bayer Pharmaceuticals. The steering committee, which included both academic authors and those employed by the sponsor, had final responsibility for the design of the study, the development of the protocol, the oversight of the study, the verification of the data, and the analyses. The sponsor collected, maintained, and analyzed the data; the academic authors had access to the data at all times through the sponsor."
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main p.1221 (PDF p.11), Discussion",
        "quote": "Our study has several potential limitations. First, patients who required extended treatment with therapeutic doses of anticoagulant agents were excluded. Therefore, it remains unknown whether the 10-mg dose of rivaroxaban would be sufficient to prevent recurrence in such patients. Second, in this study and in the previous trial comparing rivaroxaban with placebo for extended treatment of venous thromboembolism, therapy was given for up to 12 months. Consequently, additional studies are needed to determine the utility of continuing treatment for longer periods. Third, our study was not powered to show the noninferiority of the 10-mg dose of rivaroxaban to the established treatment regimen of 20 mg, so any conclusions with respect to this issue are speculative."
      }
    ]
  },
  "re-medy": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 55.4 vs 53.9 years.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Women",
          "value": "39.1% vs 38.9%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Index event",
          "value": "DVT only 65.6% vs 64.7%; PE only 22.7% vs 23.5%; both 11.7% vs 11.8%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "Mean 104.2 vs 106.6 mL/min (Cockcroft–Gault).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Weight",
          "value": "Mean 86.1 vs 86.0 kg.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Known thrombophilia",
          "value": "18.3% vs 18.4%; active cancer 4.2% vs 4.1%.",
          "src": [
            "A2"
          ]
        },
        {
          "label": "Treatment before randomization",
          "value": "Mean 198 vs 200 days (3 to 12 months required); about two fifths had rolled over from RE-COVER or RE-COVER II.",
          "src": [
            "A2",
            "A3"
          ]
        },
        {
          "label": "Cardiovascular history",
          "value": "Coronary artery disease 8.4% vs 6.1% (P=0.02); diabetes 10.5% vs 7.6% (P=0.007); hypertension 40.7% vs 36.5% (P=0.02).",
          "src": [
            "A2"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "Dabigatran",
            "Warfarin"
          ],
          "unit": "no. of patients (%) over the planned 6 to 36 months",
          "comparisons": [
            "Dabigatran vs warfarin"
          ],
          "rows": [
            {
              "label": "Recurrent or fatal VTE (primary)",
              "values": [
                "26 (1.8)",
                "18 (1.3)"
              ],
              "effects": [
                "HR 1.44 (95% CI 0.78–2.64); P=0.01 for noninferiority (margin 2.85)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Symptomatic DVT",
              "values": [
                "17 (1.2)",
                "13 (0.9)"
              ],
              "effects": [
                "HR 1.32 (95% CI 0.64–2.71)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Symptomatic nonfatal PE",
              "values": [
                "10 (0.7)",
                "5 (0.4)"
              ],
              "effects": [
                "HR 2.04 (95% CI 0.70–5.98)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "All deaths",
              "values": [
                "17 (1.2)",
                "19 (1.3)"
              ],
              "effects": [
                "HR 0.90 (95% CI 0.47–1.72)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major bleeding",
              "values": [
                "13 (0.9)",
                "25 (1.8)"
              ],
              "effects": [
                "HR 0.52 (95% CI 0.27–1.02); P=0.06"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major or clinically relevant bleeding",
              "values": [
                "80 (5.6)",
                "145 (10.2)"
              ],
              "effects": [
                "HR 0.54 (95% CI 0.41–0.71); P<0.001"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Any bleeding",
              "values": [
                "277 (19.4)",
                "373 (26.2)"
              ],
              "effects": [
                "HR 0.71 (95% CI 0.61–0.83); P<0.001"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Acute coronary syndrome on treatment",
              "values": [
                "13 (0.9)",
                "3 (0.2)"
              ],
              "effects": [
                "P=0.02"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Adverse event leading to stopping study drug",
              "values": [
                "145 (10.1)",
                "126 (8.8)"
              ],
              "effects": [
                "P=0.26"
              ],
              "src": [
                "E1"
              ]
            }
          ],
          "note": "Efficacy: patients who took at least one dose, over the planned treatment period. Bleeding: on treatment plus 3 days. Risk difference for the primary outcome at 18 months 0.38 percentage points (95% CI −0.50 to 1.25); both noninferiority criteria were met. The 13 acute coronary syndromes with dabigatran were 10 myocardial infarctions and 3 unstable angina.",
          "noteSrc": [
            "E1",
            "E2",
            "E3"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Symptomatic PE at entry",
          "value": "Primary outcome 14/491 with dabigatran vs 7/503 with warfarin (interaction P=0.275).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Previous VTE besides the index event",
          "value": "13/747 vs 13/778 (interaction P=0.200).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Active cancer",
          "value": "2/60 vs 1/59.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Age 75 or older",
          "value": "0/140 vs 0/119. The paper reports no significant subgroup differences in efficacy or bleeding.",
          "src": [
            "S1",
            "E2"
          ]
        }
      ],
      "nnt": [
        {
          "label": "From Table 2, major or clinically relevant bleeding avoided",
          "value": "About 22 patients treated with dabigatran instead of warfarin per event avoided over the planned 6 to 36 months (crude 10.2% minus 5.6%).",
          "src": [
            "N1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Dabigatran 150 mg twice daily (fixed dose) or warfarin to INR 2.0–3.0, double-dummy with sham INRs, after 3 to 12 months of initial treatment; prior anticoagulant stopped and study drug started at INR 2.3 or lower. Planned treatment 6 to 36 months.",
          "src": [
            "D1",
            "D2",
            "A3"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The PRADAXA label lists 150 mg twice daily after previous treatment to reduce the risk of recurrent DVT and PE in adults with CrCl above 30 mL/min, gives no dose for CrCl 30 mL/min or less or dialysis, and lists avoiding P-gp inhibitors when CrCl is below 50 mL/min.",
          "src": [
            "L1"
          ]
        }
      ],
      "ttr": {
        "text": "Warfarin INR 2.0–3.0 for a median of 65.3% of the time; below range 17.3% and above range 12.2%.",
        "src": [
          "T1"
        ]
      },
      "conduct": [
        {
          "label": "Enrollment",
          "value": "2866 patients at 265 sites in 33 countries, July 2006 to July 2010.",
          "src": [
            "C1",
            "C2"
          ]
        },
        {
          "label": "Design change",
          "value": "Planned for 18 months of treatment; a lower-than-expected event rate led to a larger sample (2000 to 2850) and planned treatment of 6 to 36 months, analyzed as three duration cohorts combined by meta-analysis.",
          "src": [
            "C3",
            "D2"
          ]
        },
        {
          "label": "Noninferiority margins",
          "value": "Hazard ratio upper 95% CI below 2.85 and risk difference below 2.8 percentage points at 18 months; both had to be met.",
          "src": [
            "C3"
          ]
        },
        {
          "label": "Stopped study drug early",
          "value": "276 (19.3%) vs 281 (19.7%).",
          "src": [
            "C4"
          ]
        },
        {
          "label": "Adjudication",
          "value": "Central committees unaware of assignment adjudicated recurrent VTE, bleeding, deaths, acute coronary events and liver-test abnormalities.",
          "src": [
            "D2"
          ]
        }
      ],
      "funding": {
        "text": "Boehringer Ingelheim funded, designed and conducted the trial and analyzed the data with a steering committee shared with RE-SONATE; the seven academic authors wrote the manuscript.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "The authors call the noninferiority margin of 2.85 a limitation of the design, since it accepts nearly a threefold increase in risk; the upper 95% CI (2.64) came close to it.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "Acute coronary syndromes were more frequent with dabigatran (13 vs 3); the authors say whether dabigatran raises myocardial infarction risk is unclear.",
          "src": [
            "E1",
            "LM2"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.712 (PDF p.4), Table 1",
        "quote": "Active-Control Study: Dabigatran (N = 1430) / Warfarin (N = 1426). Age Mean 55.4±15.0 / 53.9±15.3. Female sex 559 (39.1) / 555 (38.9). Weight Mean 86.1±19.3 / 86.0±18.9. Estimated creatinine clearance — ml/min 104.2±38.6 / 106.6±37.9. Deep-vein thrombosis only 938 (65.6) / 922 (64.7). Pulmonary embolism only 324 (22.7) / 335 (23.5). Both deep-vein thrombosis and pulmonary embolism 167 (11.7) / 168 (11.8). Footnote: Creatinine clearance was estimated according to the Cockcroft–Gault method."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main p.713 (PDF p.5), Table 1 (continued)",
        "quote": "Active-Control Study: Dabigatran (N = 1430) / Warfarin (N = 1426). Known thrombophilia 262 (18.3) / 263 (18.4). Active cancer 60 (4.2) / 59 (4.1). Coronary artery disease 120 (8.4) / 87 (6.1) (P = 0.02). Diabetes mellitus 150 (10.5) / 108 (7.6) (P = 0.007). Hypertension 582 (40.7) / 520 (36.5) (P = 0.02). Treatment duration before randomization — days 198±157 / 200±117. Enrolled from RE-COVER study: Dabigatran group 236 (16.5) / 254 (17.8); Warfarin group 283 (19.8) / 243 (17.0). Enrolled from RE-COVER II study 70 (4.9) / 55 (3.9).",
        "arithmetic": "From RE-COVER or RE-COVER II: 236 + 283 + 70 = 589 of 1430 (41.2%) vs 254 + 243 + 55 = 552 of 1426 (38.7%)."
      },
      {
        "id": "A3",
        "doc": "main",
        "locus": "Main p.710 (PDF p.2), Study Patients",
        "quote": "The required duration of initial treatment before trial enrollment was 3 to 12 months for the active-control study and 6 to 18 months for the placebo-control study."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.714 (PDF p.6), Table 2 (Active-Control Study)",
        "quote": "Dabigatran (N = 1430) / Warfarin (N = 1426) / Hazard Ratio (95% CI) / P Value. Primary end point of recurrent or fatal venous thromboembolism 26 (1.8) / 18 (1.3) / 1.44 (0.78–2.64) / 0.01. Symptomatic deep-vein thrombosis 17 (1.2) / 13 (0.9) / 1.32 (0.64–2.71) / 0.46. Symptomatic nonfatal pulmonary embolism 10 (0.7) / 5 (0.4) / 2.04 (0.70–5.98) / 0.19. All deaths 17 (1.2) / 19 (1.3) / 0.90 (0.47–1.72) / 0.74. Major bleeding event 13 (0.9) / 25 (1.8) / 0.52 (0.27–1.02) / 0.06. Major or clinically relevant bleeding event 80 (5.6) / 145 (10.2) / 0.54 (0.41–0.71) / <0.001. Any bleeding event 277 (19.4) / 373 (26.2) / 0.71 (0.61–0.83) / <0.001. Adverse event leading to discontinuation of study drug 145 (10.1) / 126 (8.8) / 0.26. Acute coronary syndrome During treatment 13 (0.9) / 3 (0.2) / 0.02. Footnotes: The P value for the primary outcome is for noninferiority, for which the margin was 2.85. The safety analysis by default was based on the treatment period and a 3-day washout period after the end of treatment."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.713 (PDF p.5), Results, Efficacy and Safety in the Active-Control Study",
        "quote": "the risk difference at 18 months was 0.38 percentage points (95% CI, −0.50 to 1.25) (Fig. 1A), calculated with the use of the meta-analytic approach. ... Dabigatran thus met the criteria for noninferiority to warfarin with regard to the prevention of recurrent or fatal venous thromboembolism (P<0.001 for the risk-difference criterion and P = 0.01 for the hazard–ratio criterion). There were no significant differences in efficacy ... There were no significant differences in the risk of bleeding according to study treatment in predefined subgroups."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main pp.713–714 (PDF pp.5–6), Results",
        "quote": "We observed a higher incidence of acute coronary events in the dabigatran group (events in 13 patients [0.9%]: 10 with myocardial infarction and 3 with unstable angina) than in the warfarin group (events in 3 patients [0.2%]: 1 with myocardial infarction and 2 with unstable angina)."
      },
      {
        "id": "S1",
        "doc": "supp",
        "locus": "Supplementary Appendix p.11 (PDF p.12), Figure S2 (hazard ratio of the primary outcome by subgroup, active-control study)",
        "quote": "Dabigatran Event Incidence/N / Warfarin Event Incidence/N / P Value for Interaction. Symptomatic PE Yes 14/491 / 7/503 (0.275). History of ≥1 previous VTE (excluding index event) Yes 13/747 / 13/778 (0.200). Active cancer Yes 2/60 / 1/59. Age ≥75 years 0/140 / 0/119.",
        "note": "Image-only figure; values read from a 260-dpi render (img/remedy-s2hi-12.png and crops img/remedy-s2-*.png)."
      },
      {
        "id": "N1",
        "doc": "arithmetic",
        "locus": "Derived from Table 2 (Main p.714, PDF p.6)",
        "quote": "Major or clinically relevant bleeding event 80 (5.6) / 145 (10.2).",
        "arithmetic": "10.2 − 5.6 = 4.6 percentage points; 100/4.6 = 21.7 (about 22). Crude proportions over planned treatment periods of 6 to 36 months, not a fixed-time estimate."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main pp.710–711 (PDF pp.2–3), Randomization and Treatment",
        "quote": "Prior anticoagulant therapy was discontinued, and the study drug was started when the international normalized ratio (INR) was 2.3 or lower. ... In the active-control study, patients were assigned in a 1:1 ratio to receive active dabigatran (at a fixed dose of 150 mg twice daily) and warfarin-like placebo or active warfarin and a dabigatran-like placebo. ... We adjusted the dose of warfarin or placebo to maintain an INR of 2.0 to 3.0 with the use of a point-of-care instrument that provided an encrypted INR."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main p.711 (PDF p.3), Randomization and Treatment; Follow-up and Outcome Measures",
        "quote": "The active-control study was initially designed for 18 months of treatment. Because of a lower-than-projected event rate, the protocol was amended to increase the sample and extend the planned treatment period for patients already enrolled who consented to the extension, with the resulting planned study treatment period ranging from 6 to 36 months. ... Central committees, whose members were not aware of the treatment assignments, adjudicated suspected cases of recurrent venous thromboembolism, bleeding, death, acute coronary events (as well as cerebrovascular events in the placebo-control study), and liver-function abnormalities"
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "PRADAXA label (DailyMed setid ba74e3cd-b06f-4145-b284-5fd6b84ff3c9, v48, effective 2025-06-25), Highlights (Dosage and Administration, 2.2) and Section 2.2",
        "quote": "Reduction in the Risk of Recurrence of DVT and PE in Adult Patients: For patients with CrCl > 30 mL/min: 150 mg orally, twice daily after previous treatment ( 2.2 ) ... Reduction in the Risk of Recurrence of DVT and PE CrCl ≤ 30 mL/min or on dialysis: Dosing recommendations cannot be provided CrCl < 50 mL/min with concomitant use of P-gp inhibitors: Avoid coadministration"
      },
      {
        "id": "T1",
        "doc": "main",
        "locus": "Main p.712 (PDF p.4), Results, Treatment and Follow-up",
        "quote": "In the warfarin group, the INR was in the therapeutic range (2.0 to 3.0) for a median of 65.3% of the time. The INR was below the therapeutic range 17.3% of the time and above the therapeutic range 12.2% of the time."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.710 (PDF p.2), Study Patients",
        "quote": "We recruited patients for the active-control study from 265 sites in 33 countries and for the placebo-control study from 147 sites in 21 countries."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main p.712 (PDF p.4), Results, Patients",
        "quote": "From July 2006 through July 2010, a total of 2866 patients underwent randomization in the active-control study, and from November 2007 through September 2010, a total of 1353 patients underwent randomization in the placebo-control study"
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main p.711 (PDF p.3), Statistical Analysis",
        "quote": "with a power of 85% to exclude a hazard ratio of 2.85 (the noninferiority margin for the hazard ratio), ... and an absolute increase in the risk of recurrent venous thromboembolism of 2.8 percentage points at 18 months (the noninferiority margin for the risk difference), at a one-sided alpha level of 0.025. To meet these specifications, we estimated that we would need to enroll 2000 patients. In the protocol amendment described above, the sample was increased to 2850 patients. ... the protocol was further revised to group the study participants into three cohorts according to the duration of treatment (<18 months, 18 months, or >18 months) and to perform a meta-analysis of these three cohorts for the primary efficacy outcome. ... Both estimates had to satisfy the noninferiority criteria for dabigatran to be judged to be noninferior."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main p.712 (PDF p.4), Results, Treatment and Follow-up",
        "quote": "In the active-control study, the study drug was stopped early in 276 patients (19.3%) in the dabigatran group ... and in 281 patients (19.7%) in the warfarin group"
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.710 (PDF p.2), Study Design",
        "quote": "Both studies had a randomized, double-blind design and enrolled patients who had completed at least 3 months of treatment for venous thromboembolism. Both studies were funded, designed, and conducted, and the data analyzed, by Boehringer Ingelheim in conjunction with the steering committee, which was a common steering committee for the two trials. The members of the steering committee (the seven academic authors), who had independent access to the data, wrote the manuscript and made the decision to submit it for publication."
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main p.717 (PDF p.9), Discussion",
        "quote": "The upper limit of the 95% confidence interval for the hazard ratio (2.64) was close to the predefined noninferiority margin (2.85) ... The prespecified noninferiority margin for the hazard ratio of 2.85 is large, since it allows an increase in risk by a factor of nearly 3 to be accepted as noninferior. This is a limitation of the trial design."
      },
      {
        "id": "LM2",
        "doc": "main",
        "locus": "Main p.718 (PDF p.10), Discussion",
        "quote": "There was a higher rate of acute coronary events with dabigatran than with warfarin, with no significant difference in these events between dabigatran and placebo. ... Whether dabigatran increases the risk of myocardial infarction is therefore still unclear."
      }
    ]
  },
  "re-sonate": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 56.1 vs 55.5 years.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Women",
          "value": "44.1% vs 45.0%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Index event",
          "value": "DVT only 63.3% vs 66.6%; PE only 26.9% vs 26.9%; both 6.9% vs 5.3%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "Mean 99.6 vs 101.2 mL/min (Cockcroft–Gault).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Known thrombophilia",
          "value": "12.8% vs 10.3%; previous cancer 6.5% vs 5.6%. Active cancer was an exclusion.",
          "src": [
            "A2"
          ]
        },
        {
          "label": "Treatment before randomization",
          "value": "Mean 293 vs 299 days (6 to 18 months required).",
          "src": [
            "A2",
            "A3"
          ]
        },
        {
          "label": "Previous VTE",
          "value": "Only 2 dabigatran patients had VTE before the index event, so that subgroup is not shown in the supplement.",
          "src": [
            "S1"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "Dabigatran",
            "Placebo"
          ],
          "unit": "no. of patients (%) over 6 months of treatment",
          "comparisons": [
            "Dabigatran vs placebo"
          ],
          "rows": [
            {
              "label": "Recurrent or fatal VTE or unexplained death (primary)",
              "values": [
                "3 (0.4)",
                "37 (5.6)"
              ],
              "effects": [
                "HR 0.08 (95% CI 0.02–0.25); P<0.001"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Symptomatic DVT",
              "values": [
                "2 (0.3)",
                "22 (3.3)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Symptomatic nonfatal PE",
              "values": [
                "1 (0.1)",
                "14 (2.1)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Unexplained death",
              "values": [
                "0",
                "2 (0.3)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major bleeding",
              "values": [
                "2 (0.3)",
                "0"
              ],
              "effects": [
                "Not estimable; P=1.0"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major or clinically relevant bleeding",
              "values": [
                "36 (5.3)",
                "12 (1.8)"
              ],
              "effects": [
                "HR 2.92 (95% CI 1.52–5.60); P=0.001"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Any bleeding",
              "values": [
                "72 (10.5)",
                "39 (5.9)"
              ],
              "effects": [
                "HR 1.82 (95% CI 1.23–2.68); P=0.003"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Adverse event leading to stopping study drug",
              "values": [
                "50 (7.3)",
                "81 (12.3)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            }
          ],
          "note": "Efficacy: patients who took at least one dose, over the planned treatment period. Bleeding: 684 vs 659 treated patients, on treatment plus 3 days; neither major bleed was fatal or in a critical organ. Rectal bleeding 2.8% vs 0.8%. Acute coronary syndrome: 1 in each group. After 12 more months off treatment (completed by 98.5%), the cumulative primary outcome was 6.9% vs 10.7% (HR 0.61; 95% CI 0.42–0.88).",
          "noteSrc": [
            "E1",
            "E2",
            "E3"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Index event PE",
          "value": "Primary outcome 0/230 with dabigatran vs 14/213 with placebo (interaction P=0.987).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Age 65 or older",
          "value": "1/237 vs 19/215 (interaction P=0.564 across age groups).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "CrCl 30 to below 50 mL/min",
          "value": "1/41 vs 1/30 (interaction P=0.371 across CrCl groups). The paper reports no significant subgroup differences in efficacy.",
          "src": [
            "S1",
            "E2"
          ]
        }
      ],
      "nnt": [
        {
          "label": "From Table 3, recurrent VTE prevented",
          "value": "About 19 patients treated for 6 months per event prevented (crude 5.6% minus 0.4%).",
          "src": [
            "N1"
          ]
        },
        {
          "label": "From Table 3, major or clinically relevant bleeding caused",
          "value": "About 29 patients treated for 6 months per extra event (crude 5.3% minus 1.8%).",
          "src": [
            "N1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Dabigatran 150 mg twice daily (fixed dose) or matching placebo for 6 months after 6 to 18 months of initial treatment; prior anticoagulant stopped and study drug started at INR 2.3 or lower; no coagulation monitoring.",
          "src": [
            "D1",
            "A3"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The PRADAXA label lists 150 mg twice daily after previous treatment to reduce the risk of recurrent DVT and PE in adults with CrCl above 30 mL/min, gives no dose for CrCl 30 mL/min or less or dialysis, and lists avoiding P-gp inhibitors when CrCl is below 50 mL/min.",
          "src": [
            "L1"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Enrollment",
          "value": "1353 patients at 147 sites in 21 countries, November 2007 to September 2010.",
          "src": [
            "C1",
            "C2"
          ]
        },
        {
          "label": "Design",
          "value": "Double-blind, placebo-controlled, stratified by study center; amended 6 months in to add 12 months of follow-up after treatment ended.",
          "src": [
            "D1",
            "C3"
          ]
        },
        {
          "label": "Planned size",
          "value": "36 events for 95% power to detect a 70% relative reduction; about 1800 patients assumed, with a 3% placebo event rate at 6 months.",
          "src": [
            "C3"
          ]
        },
        {
          "label": "Stopped study drug early",
          "value": "71 (10.4%) vs 99 (15.0%).",
          "src": [
            "C4"
          ]
        }
      ],
      "funding": {
        "text": "Boehringer Ingelheim funded, designed and conducted the trial and analyzed the data with a steering committee shared with RE-MEDY; the seven academic authors wrote the manuscript.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "Treatment lasted 6 months; recurrences continued after stopping, with a cumulative 6.9% vs 10.7% at the end of 12 months' further follow-up.",
          "src": [
            "E2",
            "C3"
          ]
        },
        {
          "text": "Active cancer was an exclusion, only 2 dabigatran patients had VTE before the index event, and there were too few major bleeds (2 vs 0) to estimate a hazard ratio.",
          "src": [
            "A2",
            "S1",
            "E1"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.712 (PDF p.4), Table 1",
        "quote": "Placebo-Control Study: Dabigatran (N = 681) / Placebo (N = 662). Age Mean 56.1±15.5 / 55.5±15.1. Female sex 300 (44.1) / 298 (45.0). Estimated creatinine clearance — ml/min 99.6±35.8 / 101.2±37.1. Deep-vein thrombosis only 431 (63.3) / 441 (66.6). Pulmonary embolism only 183 (26.9) / 178 (26.9). Both deep-vein thrombosis and pulmonary embolism 47 (6.9) / 35 (5.3). Footnote: Creatinine clearance was estimated according to the Cockcroft–Gault method."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main p.713 (PDF p.5), Table 1 (continued)",
        "quote": "Placebo-Control Study: Dabigatran (N = 681) / Placebo (N = 662). Known thrombophilia 87 (12.8) / 68 (10.3). Active cancer 1¶ / 2¶. Previous cancer 44 (6.5) / 37 (5.6). Treatment duration before randomization — days 293±107 / 299±110. Footnote ¶: Active cancer was an exclusion criterion, and the numbers represent protocol violations."
      },
      {
        "id": "A3",
        "doc": "main",
        "locus": "Main p.710 (PDF p.2), Study Patients",
        "quote": "The required duration of initial treatment before trial enrollment was 3 to 12 months for the active-control study and 6 to 18 months for the placebo-control study."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.717 (PDF p.9), Table 3 (Placebo-Control Study)",
        "quote": "Dabigatran (N = 681) / Placebo (N = 662) / Hazard Ratio (95% CI) / P Value. Primary end point of recurrent or fatal venous thromboembolism or unexplained death 3 (0.4) / 37 (5.6) / 0.08 (0.02–0.25) / <0.001. Symptomatic deep-vein thrombosis 2 (0.3) / 22 (3.3). Symptomatic nonfatal pulmonary embolism 1 (0.1) / 14 (2.1). Unexplained death 0 / 2 (0.3). Major bleeding event 2 (0.3) / 0 / Not estimable / 1.0. Major or clinically relevant bleeding event 36 (5.3) / 12 (1.8) / 2.92 (1.52–5.60) / 0.001. Any bleeding event 72 (10.5) / 39 (5.9) / 1.82 (1.23–2.68) / 0.003. Adverse event leading to discontinuation of study drug 50 (7.3) / 81 (12.3). Acute coronary syndrome during treatment 1 (0.1) / 1 (0.2). Footnotes: The safety analysis included 684 patients who received dabigatran and 659 who received placebo. None of the major bleeding events were fatal or occurred in a critical organ."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.714 (PDF p.6), Results, Efficacy and Safety in the Placebo-Control Study",
        "quote": "There were no significant differences in efficacy according to study treatment in predefined subgroups (Fig. S3 in the Supplementary Appendix). The extended 12-month follow-up was completed for 1323 of the 1343 patients who underwent randomization and received the study drug (98.5%), at which point the cumulative incidence of the primary efficacy outcome was 6.9% in the dabigatran group as compared with 10.7% in the placebo group (hazard ratio, 0.61; 95% CI, 0.42 to 0.88)."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main p.715 (PDF p.7), Results",
        "quote": "Rectal bleeding occurred in 19 patients (2.8%) in the dabigatran group and in 5 patients (0.8%) in the placebo group, whereas the incidence of bleeding at other sites was similar in the two groups. In this study, there was 1 acute coronary event in each group."
      },
      {
        "id": "S1",
        "doc": "supp",
        "locus": "Supplementary Appendix p.12 (PDF p.13), Figure S3 (hazard ratio of the primary outcome by subgroup, placebo-control study)",
        "quote": "Dabigatran Event Incidence/N / Placebo Event Incidence/N / P Value for Interaction. Qualifying index event as PE Yes 0/230 / 14/213 (0.987). Age ≥65 years 1/237 / 19/215 (age category 0.564). Creatinine clearance 30 to <50 mL/min 1/41 / 1/30 (0.371). Footnote: Only 2 dabigatran patients (no events) had \"History of ≥1 previous VTE (excluding the index event)\", hence these subgroups are not presented.",
        "note": "Image-only figure apart from the footnote; values read from a 220-dpi render (img/resonate-s3-13.png)."
      },
      {
        "id": "N1",
        "doc": "arithmetic",
        "locus": "Derived from Table 3 (Main p.717, PDF p.9)",
        "quote": "Primary end point 3 (0.4) / 37 (5.6). Major or clinically relevant bleeding event 36 (5.3) / 12 (1.8).",
        "arithmetic": "Recurrence: 5.6 − 0.4 = 5.2 percentage points; 100/5.2 = 19.2 (about 19). Bleeding: 5.3 − 1.8 = 3.5 percentage points; 100/3.5 = 28.6 (about 29). Crude proportions over the 6-month treatment period."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main pp.710–711 (PDF pp.2–3), Randomization and Treatment",
        "quote": "Randomization was stratified according to the presence or absence of active cancer and according to the index diagnosis (deep-vein thrombosis or pulmonary embolism) in the active-control study and according to study center in the placebo-control study. Prior anticoagulant therapy was discontinued, and the study drug was started when the international normalized ratio (INR) was 2.3 or lower. ... In the placebo-control study, patients were assigned in a 1:1 ratio to receive dabigatran (at a fixed dose of 150 mg twice daily) or a matching placebo. Laboratory monitoring of coagulation was not performed in the placebo-control study"
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "PRADAXA label (DailyMed setid ba74e3cd-b06f-4145-b284-5fd6b84ff3c9, v48, effective 2025-06-25), Highlights (Dosage and Administration, 2.2) and Section 2.2",
        "quote": "Reduction in the Risk of Recurrence of DVT and PE in Adult Patients: For patients with CrCl > 30 mL/min: 150 mg orally, twice daily after previous treatment ( 2.2 ) ... Reduction in the Risk of Recurrence of DVT and PE CrCl ≤ 30 mL/min or on dialysis: Dosing recommendations cannot be provided CrCl < 50 mL/min with concomitant use of P-gp inhibitors: Avoid coadministration"
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.710 (PDF p.2), Study Patients",
        "quote": "We recruited patients for the active-control study from 265 sites in 33 countries and for the placebo-control study from 147 sites in 21 countries."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main p.712 (PDF p.4), Results, Patients",
        "quote": "from November 2007 through September 2010, a total of 1353 patients underwent randomization in the placebo-control study"
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main p.711 (PDF p.3), Follow-up and Outcome Measures; Statistical Analysis",
        "quote": "The placebo-control study was amended, 6 months after recruitment of the first patient, to extend the follow-up to 12 months after completion of the study treatment to evaluate the long-term risk of recurrence. ... We assumed a 70% reduction in the relative risk of the primary outcome with dabigatran and planned for a power of 95% to detect this difference, at a two-sided alpha of 0.05; on the basis of these specifications, 36 events were required. With an assumed frequency of the primary outcome of 3% at 6 months in the placebo group, a sample of approximately 1800 patients was needed."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main p.712 (PDF p.4), Results, Treatment and Follow-up",
        "quote": "The study drug was stopped early in 71 patients (10.4%) in the dabigatran group ... and in 99 patients (15.0%) in the placebo group"
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.710 (PDF p.2), Study Design",
        "quote": "Both studies had a randomized, double-blind design and enrolled patients who had completed at least 3 months of treatment for venous thromboembolism. Both studies were funded, designed, and conducted, and the data analyzed, by Boehringer Ingelheim in conjunction with the steering committee, which was a common steering committee for the two trials. The members of the steering committee (the seven academic authors), who had independent access to the data, wrote the manuscript and made the decision to submit it for publication."
      }
    ]
  },
  "augustus": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Median 70.7 years (IQR 64.2–77.2).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Women",
          "value": "29.0%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function",
          "value": "CrCl was not reported; serum creatinine 1.5 mg/dL or higher in 8.4%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Stroke and bleeding risk",
          "value": "Mean CHA2DS2-VASc 3.9 (SD 1.6), median 4 (IQR 3–5); mean HAS-BLED 2.9 (SD 0.9), median 3.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Prior stroke, TIA or thromboembolism",
          "value": "13.8%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Index event",
          "value": "ACS with PCI 37.3%, medically managed ACS 23.9%, elective PCI 38.8%; median 6 days from index event to randomization.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "P2Y12 inhibitor",
          "value": "Clopidogrel 92.6%, ticagrelor 6.2%, prasugrel 1.1%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Prior anticoagulant use",
          "value": "29.0% had used a VKA for 30 consecutive days at any time; 49.0% had recently used any oral anticoagulant.",
          "src": [
            "A2"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "Apixaban vs VKA",
          "arms": [
            "Apixaban",
            "VKA"
          ],
          "unit": "% of patients at 6 months",
          "comparisons": [
            "Apixaban vs VKA"
          ],
          "rows": [
            {
              "label": "ISTH major bleeding",
              "values": [
                "3.0",
                "4.6"
              ],
              "effects": [
                "HR 0.64 (95% CI 0.47–0.86)"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Intracranial hemorrhage",
              "values": [
                "0.2",
                "0.6"
              ],
              "effects": [
                "HR 0.39 (95% CI 0.14–1.12)"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Stroke",
              "values": [
                "0.6",
                "1.1"
              ],
              "effects": [
                "HR 0.50 (95% CI 0.26–0.97)"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Myocardial infarction",
              "values": [
                "3.1",
                "3.5"
              ],
              "effects": [
                "HR 0.89 (95% CI 0.65–1.23)"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Definite or probable stent thrombosis",
              "values": [
                "0.6",
                "0.8"
              ],
              "effects": [
                "HR 0.77 (95% CI 0.38–1.56)"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Death",
              "values": [
                "3.3",
                "3.2"
              ],
              "effects": [
                "HR 1.03 (95% CI 0.75–1.42)"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Death or hospitalization",
              "values": [
                "23.5",
                "27.4"
              ],
              "effects": [
                "HR 0.83 (95% CI 0.74–0.93); P=0.002"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Death or ischemic event",
              "values": [
                "6.7",
                "7.1"
              ],
              "effects": [
                "HR 0.93 (95% CI 0.75–1.16); not significant"
              ],
              "src": [
                "E1"
              ]
            }
          ]
        },
        {
          "title": "Aspirin vs placebo",
          "arms": [
            "Aspirin",
            "Placebo"
          ],
          "unit": "% of patients at 6 months",
          "comparisons": [
            "Aspirin vs placebo"
          ],
          "rows": [
            {
              "label": "ISTH major bleeding",
              "values": [
                "4.7",
                "2.9"
              ],
              "effects": [
                "HR 1.70 (95% CI 1.25–2.31)"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Intracranial hemorrhage",
              "values": [
                "0.4",
                "0.4"
              ],
              "effects": [
                "HR 0.82 (95% CI 0.32–2.07)"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Stroke",
              "values": [
                "0.9",
                "0.8"
              ],
              "effects": [
                "HR 1.06 (95% CI 0.56–1.98)"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Myocardial infarction",
              "values": [
                "2.9",
                "3.6"
              ],
              "effects": [
                "HR 0.81 (95% CI 0.59–1.12)"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Definite or probable stent thrombosis",
              "values": [
                "0.5",
                "0.9"
              ],
              "effects": [
                "HR 0.52 (95% CI 0.25–1.08)"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Death",
              "values": [
                "3.1",
                "3.4"
              ],
              "effects": [
                "HR 0.91 (95% CI 0.66–1.26)"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Death or hospitalization",
              "values": [
                "26.2",
                "24.7"
              ],
              "effects": [
                "HR 1.08 (95% CI 0.96–1.21); not significant"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Death or ischemic event",
              "values": [
                "6.5",
                "7.3"
              ],
              "effects": [
                "HR 0.89 (95% CI 0.71–1.11); not tested"
              ],
              "src": [
                "E1"
              ]
            }
          ],
          "note": "Bleeding rows are as-treated; efficacy rows are by randomized group. Ischemic event = stroke, myocardial infarction, definite or probable stent thrombosis, or urgent revascularization. GI bleeding and a net clinical outcome were not reported in the main paper.",
          "noteSrc": [
            "E3",
            "C3"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Age 80 or older",
          "text": "Apixaban vs VKA, major or clinically relevant nonmajor bleeding: HR 0.85 (95% CI 0.59–1.21), vs 0.68 below 65 and 0.64 at 65 to below 80. Interaction P=0.429.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Weight 60 kg or less",
          "text": "HR 0.47 (95% CI 0.26–0.87) vs 0.71 (95% CI 0.60–0.84) above 60 kg. Interaction P=0.207.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Serum creatinine 1.5 mg/dL or higher",
          "text": "HR 0.57 (95% CI 0.33–0.97) vs 0.70 below 1.5. Interaction P=0.452.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "With or without aspirin",
          "text": "HR 0.71 (95% CI 0.57–0.87) with aspirin and 0.65 (95% CI 0.49–0.86) with placebo. Interaction P=0.635.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Index event",
          "text": "HR 0.44 (95% CI 0.28–0.68) for ACS without PCI, 0.68 (95% CI 0.52–0.89) for ACS with PCI and 0.82 (95% CI 0.64–1.04) for elective PCI. Interaction P=0.052.",
          "src": [
            "S1"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Apixaban vs VKA, major or clinically relevant nonmajor bleeding",
          "value": "24 over 6 months (paper's own figure).",
          "src": [
            "N1"
          ]
        },
        {
          "label": "Apixaban vs VKA, death or hospitalization",
          "value": "26 over 6 months (paper's own figure).",
          "src": [
            "N1"
          ]
        },
        {
          "label": "Aspirin vs placebo, major or clinically relevant nonmajor bleeding (harm)",
          "value": "14 over 6 months (paper's own figure).",
          "src": [
            "N1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Apixaban 5 mg twice daily, or 2.5 mg twice daily with two or more of: age 80 or older, weight 60 kg or less, creatinine 1.5 mg/dL or higher (the paper cites the apixaban label's NVAF criteria). 229 of 2290 apixaban patients (10.0%) received 2.5 mg. VKA to INR 2.0–3.0. Aspirin 81 mg or matching placebo once daily. P2Y12 inhibitor chosen by the treating physician. Trial therapy lasted 6 months.",
          "src": [
            "D1",
            "D2"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The ELIQUIS label's NVAF dosing (5 mg twice daily; 2.5 mg twice daily with at least 2 of the same three characteristics) is unchanged from the criteria the trial used.",
          "src": [
            "L1"
          ]
        }
      ],
      "ttr": {
        "text": "VKA group median TTR 59% (Rosendaal); mean 55.95%. Median time with INR below 2.0 was 23% and above 3.0 was 3%.",
        "src": [
          "T1",
          "T2"
        ]
      },
      "conduct": [
        {
          "label": "Follow-up",
          "value": "6 months, with a month-7 visit to record therapy transitions.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Stopped trial drug early",
          "value": "Apixaban 12.7%, VKA 13.8%, aspirin 16.9%, placebo 14.8%.",
          "src": [
            "C2"
          ]
        },
        {
          "label": "Lost to follow-up",
          "value": "13 patients (0.3%) for vital status.",
          "src": [
            "C2"
          ]
        },
        {
          "label": "Analysis populations",
          "value": "Primary bleeding outcome: patients who took at least one dose, to 2 days after stopping (as-treated). Secondary outcomes: all randomized patients through 6 months.",
          "src": [
            "C3"
          ]
        },
        {
          "label": "Noninferiority margin",
          "value": "Relative margin 1.2 at the upper one-sided 97.5% confidence level.",
          "src": [
            "C4"
          ]
        },
        {
          "label": "Blinding and interaction",
          "value": "Apixaban vs VKA was open-label; aspirin vs placebo was double-blind. No interaction between the two factors for the primary outcome (P=0.64).",
          "src": [
            "C5",
            "C2"
          ]
        }
      ],
      "funding": {
        "text": "Bristol-Myers Squibb and Pfizer. Statistical analyses were performed independently at the Duke Clinical Research Institute, with data-management help from Bristol-Myers Squibb.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "The authors note TTR in the VKA group was modestly lower than in some earlier AF trials.",
          "src": [
            "L2"
          ]
        },
        {
          "text": "The authors note the trial was not large enough to detect potentially important differences in less common ischemic outcomes such as stent thrombosis.",
          "src": [
            "L2"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main eprint p.5 (PDF p.6), Table 1 (Total column)",
        "quote": "Age median 70.7; IQR 64.2–77.2. Female sex 1337 (29.0). Serum creatinine ≥1.5 mg/dl 380/4532 (8.4). CHA2DS2-VASc 3.9±1.6. HAS-BLED 2.9±0.9. Stroke, TIA, or thromboembolism 633/4581 (13.8). Clopidogrel 4165/4496 (92.6); Prasugrel 51/4496 (1.1); Ticagrelor 280/4496 (6.2). Acute coronary syndrome and PCI 1714/4595 (37.3); Medically managed acute coronary syndrome 1097/4595 (23.9); Elective PCI 1784/4595 (38.8)."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main eprint p.4 (PDF p.5), Results: Patients",
        "quote": "The median time from the index event to randomization was 6 days ... The median CHA2DS2-VASc score was 4 (interquartile range, 3 to 5), and the median HAS-BLED score was 3 (interquartile range, 2 to 3). Less than one third of the patients (29.0%) had previous use of a vitamin K antagonist for 30 consecutive days at any time, and approximately half the patients (49.0%) had recently used an oral anticoagulant of any kind."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main eprint p.9 (PDF p.10), Table 2",
        "quote": "Death or hospitalization 541/2306 (23.5) / 632/2308 (27.4); 0.83 (0.74–0.93); 0.002. Death or ischemic event 154/2306 (6.7) / 163/2308 (7.1); 0.93 (0.75–1.16); NS. Aspirin vs placebo: Death or hospitalization 604/2307 (26.2) / 569/2307 (24.7); 1.08 (0.96–1.21); NS. Death or ischemic event 149/2307 (6.5) / 168/2307 (7.3); 0.89 (0.71–1.11); NT (not tested).",
        "note": "95% CI; outcomes through 6 months (Table 2 title)."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main eprint p.10 (PDF p.11), Table 3 safety outcomes",
        "quote": "ISTH major bleeding 69 (3.0) / 104 (4.6); 0.64 (0.47–0.86); aspirin 108 (4.7) / placebo 65 (2.9); 1.70 (1.25–2.31). Intracranial hemorrhage 5 (0.2) / 13 (0.6); 0.39 (0.14–1.12); 8 (0.4) / 10 (0.4); 0.82 (0.32–2.07). 95% CI. At 6 months."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main eprint p.11 (PDF p.12), Table 3 efficacy outcomes and footnote",
        "quote": "Death 77 (3.3) / 74 (3.2); 1.03 (0.75–1.42); 72 (3.1) / 79 (3.4); 0.91 (0.66–1.26). Stroke 13 (0.6) / 26 (1.1); 0.50 (0.26–0.97); 20 (0.9) / 19 (0.8); 1.06 (0.56–1.98). Myocardial infarction 72 (3.1) / 80 (3.5); 0.89 (0.65–1.23); 68 (2.9) / 84 (3.6); 0.81 (0.59–1.12). ARC definite or probable stent thrombosis 14 (0.6) / 18 (0.8); 0.77 (0.38–1.56); 11 (0.5) / 21 (0.9); 0.52 (0.25–1.08). Footnote: safety outcome analyses as-treated; efficacy by randomized group.",
        "note": "95% CI."
      },
      {
        "id": "S1",
        "doc": "supp",
        "locus": "Supplement printed p.8 (PDF p.9), Figure S1A (major or clinically relevant nonmajor bleeding, apixaban vs VKA)",
        "quote": "Antiplatelet therapy P 0.635: Aspirin 0.71 (0.57, 0.87); Aspirin placebo 0.65 (0.49, 0.86). Age P 0.429: <65 0.68 (0.47, 0.99); >=65 to <80 0.64 (0.52, 0.80); >=80 0.85 (0.59, 1.21). Weight P 0.207: <=60 kg 0.47 (0.26, 0.87); >60 kg 0.71 (0.60, 0.84). Serum creatinine P 0.452: <1.5 mg/dL 0.70 (0.59, 0.84); >=1.5 mg/dL 0.57 (0.33, 0.97). Indication P 0.052: ACS and no PCI 0.44 (0.28, 0.68); ACS and PCI 0.68 (0.52, 0.89); PCI only 0.82 (0.64, 1.04).",
        "note": "Image-only forest plot; values transcribed from a rendered crop. 95% CI."
      },
      {
        "id": "N1",
        "doc": "main",
        "locus": "Main eprint p.6 (PDF p.7), Results: Bleeding; Death or Hospitalization",
        "quote": "The number needed to treat over a period of 6 months to avoid one ISTH major or clinically relevant nonmajor bleeding event with apixaban instead of a vitamin K antagonist was 24 ... to avoid one death or hospitalization ... was 26 ... The number needed to harm over a period of 6 months to cause one ... bleeding event with aspirin instead of placebo was 14.",
        "arithmetic": "Check: 14.7 − 10.5 = 4.2 points, 100/4.2 = 23.8 (24); 27.4 − 23.5 = 3.9, 100/3.9 = 25.6 (26); 16.1 − 9.0 = 7.1, 100/7.1 = 14.1 (14). Over 6 months, not per year."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main eprint p.3 (PDF p.4), Trial Regimen and Outcomes",
        "quote": "In accordance with the apixaban label instructions for stroke prevention in patients with atrial fibrillation, patients ... were directed to take 5 mg twice daily or to take 2.5 mg twice daily if they met two or more of the following dose-reduction criteria: were at least 80 years of age, had a weight of no more than 60 kg, or had a creatinine level of at least 1.5 mg per deciliter ... target international normalized ratio (INR) within a range of 2.0 to 3.0 ... aspirin at a dose of 81 mg or a matching placebo once daily. After 6 months, patients were transitioned ... The choice of P2Y12 inhibitor was left to the discretion of the treating physician."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main eprint p.4 (PDF p.5), Results",
        "quote": "A total of 229 of 2290 patients (10.0%) who had been randomly assigned to receive apixaban received the dose of 2.5 mg twice daily."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Highlights (Dosage and Administration, 2.1)",
        "quote": "NVAF: The recommended dose is 5 mg orally twice daily. In patients with at least 2 of the following characteristics: age greater than or equal to 80 years, body weight less than or equal to 60 kg, or serum creatinine greater than or equal to 1.5 mg/dL, the recommended dose is 2.5 mg orally twice daily."
      },
      {
        "id": "T1",
        "doc": "main",
        "locus": "Main eprint p.6 (PDF p.7), Results",
        "quote": "The median percentage of time in the therapeutic range, as calculated by the Rosendaal method, was 59% among patients assigned to receive a vitamin K antagonist ... time ... INR above 3.0 was 3%, and the median percentage of time with an INR below 2.0 was 23%."
      },
      {
        "id": "T2",
        "doc": "supp",
        "locus": "Supplement printed p.21 (PDF p.22), Table S2",
        "quote": "Time in target INR range (Rosendaal Method): n 1977; Median 58.57% (33.31%, 81.03%); Mean (SD) 55.95% (30.586%)."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main eprint p.3 (PDF p.4), Outcomes",
        "quote": "All the patients who underwent randomization were to be followed through 6 months, with an additional visit at month 7 to record transitions in antithrombotic therapy."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main eprint p.6 (PDF p.7), Results",
        "quote": "12.7% stopped apixaban and 13.8% stopped the vitamin K antagonist ... 16.9% stopped aspirin and 14.8% stopped placebo ... A total of 13 patients (0.3%) were lost to follow-up for vital status ... No significant interaction was noted between the two randomization factors with regard to the primary outcome (P = 0.64 for interaction)."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main eprint p.4 (PDF p.5), Statistical Analysis; Outcomes p.3",
        "quote": "The population for the primary outcome analysis included all the patients who underwent randomization and received at least one dose of a trial drug or placebo. Events were counted ... through 2 days after the permanent discontinuation ... secondary outcome analyses included all the patients who underwent randomization ... through the 6-month visit. Ischemic events (stroke, myocardial infarction, stent thrombosis [definite or probable], or urgent revascularization)."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main eprint p.4 (PDF p.5), Statistical Analysis",
        "quote": "a prespecified noninferiority relative margin of 1.2 at the upper one-sided 97.5% level of confidence."
      },
      {
        "id": "C5",
        "doc": "main",
        "locus": "Main eprint p.3 (PDF p.4), Trial Regimen",
        "quote": "The treatment regimen comparing apixaban with a vitamin K antagonist was open-label; however, the regimen comparing aspirin with matching placebo was double-blind."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main eprint p.14 (PDF p.15) and p.2 (PDF p.3)",
        "quote": "Supported by Bristol-Myers Squibb and Pfizer. Although Bristol-Myers Squibb assisted with data management, all the statistical analyses were performed independently at the DCRI."
      },
      {
        "id": "L2",
        "doc": "main",
        "locus": "Main eprint p.14 (PDF p.15), Discussion",
        "quote": "There are limitations to our trial. The time in the therapeutic range for the patients who received a vitamin K antagonist was modestly lower than in some previous randomized trials ... Our trial was not designed to be large enough to detect potentially clinically important differences in less common but important individual ischemic outcomes."
      }
    ]
  },
  "mariner": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 69.7 years in both groups; 75 or older 35.9% vs 35.6%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Men",
          "value": "52.1% vs 52.5%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Reason for admission",
          "value": "Heart failure 40.6% vs 39.9%; respiratory insufficiency or COPD exacerbation 26.2% vs 26.8%; infectious disease 17.5% vs 17.4%; ischemic stroke 14.3% vs 14.4%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "30 to below 50 mL/min in 18.3% of each group (the 7.5 mg stratum).",
          "src": [
            "A1",
            "D1"
          ]
        },
        {
          "label": "Risk enrichment",
          "value": "Modified IMPROVE score 4 or more 33.6% vs 34.5%; d-dimer more than twice the upper limit of normal 70.4% vs 70.5%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Index stay",
          "value": "Mean 6.7 days in hospital; ICU or CCU stay 54.3% vs 53.9%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Antiplatelet use",
          "value": "Aspirin 52.6% vs 50.7%; thienopyridine 6.0% vs 6.5%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "White race",
          "value": "96.3% vs 96.6%.",
          "src": [
            "A1"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "Rivaroxaban",
            "Placebo"
          ],
          "unit": "no./total no. (%) over the 45-day treatment phase",
          "comparisons": [
            "Rivaroxaban vs placebo"
          ],
          "rows": [
            {
              "label": "Symptomatic VTE or VTE-related death (primary)",
              "values": [
                "50/6007 (0.83)",
                "66/6012 (1.10)"
              ],
              "effects": [
                "HR 0.76 (95% CI 0.52–1.09); P=0.14"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Primary, CrCl 50 mL/min or more (10 mg)",
              "values": [
                "32/4909 (0.65)",
                "48/4913 (0.98)"
              ],
              "effects": [
                "HR 0.67 (95% CI 0.43–1.04)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Primary, CrCl 30 to below 50 mL/min (7.5 mg)",
              "values": [
                "18/1098 (1.64)",
                "18/1099 (1.64)"
              ],
              "effects": [
                "HR 1.00 (95% CI 0.52–1.92)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "VTE-related death",
              "values": [
                "43/6007 (0.72)",
                "46/6012 (0.77)"
              ],
              "effects": [
                "HR 0.93 (95% CI 0.62–1.42)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Symptomatic VTE",
              "values": [
                "11/6007 (0.18)",
                "25/6012 (0.42)"
              ],
              "effects": [
                "HR 0.44 (95% CI 0.22–0.89)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Symptomatic VTE or death from any cause",
              "values": [
                "78/6007 (1.30)",
                "107/6012 (1.78)"
              ],
              "effects": [
                "HR 0.73 (95% CI 0.54–0.97)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Death from any cause",
              "values": [
                "71/6007 (1.18)",
                "89/6012 (1.48)"
              ],
              "effects": [
                "HR 0.80 (95% CI 0.58–1.09)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major bleeding (principal safety outcome)",
              "values": [
                "17/5982 (0.28)",
                "9/5980 (0.15)"
              ],
              "effects": [
                "HR 1.88 (95% CI 0.84–4.23)"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Fatal bleeding",
              "values": [
                "2/5982 (0.03)",
                "0/5980"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Nonmajor clinically relevant bleeding",
              "values": [
                "85/5982 (1.42)",
                "51/5980 (0.85)"
              ],
              "effects": [
                "HR 1.66 (95% CI 1.17–2.35)"
              ],
              "src": [
                "E2"
              ]
            }
          ],
          "note": "Efficacy in the intention-to-treat population; bleeding in the safety population. The primary outcome was not significant, so the secondary outcomes are exploratory, and the confidence intervals are not adjusted. Risk difference for the primary outcome −0.27 percentage points (95% CI −0.61 to 0.08).",
          "noteSrc": [
            "E1",
            "E3"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Age 75 or older",
          "value": "Primary outcome 25/2154 (1.2%) vs 34/2140 (1.6%); HR 0.73 (95% CI 0.43–1.22).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Region",
          "value": "Most patients were in Eastern Europe (4985 rivaroxaban and 4988 placebo): 41/4985 (0.8%) vs 51/4988 (1.0%); HR 0.80 (95% CI 0.53–1.21). North America 0/166 vs 3/168.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Interactions",
          "value": "No significant interactions for the primary outcome. For major bleeding, interactions with length of the index stay (P=0.02) and in-hospital thromboprophylaxis (P=0.03).",
          "src": [
            "S2"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Paper's estimate",
          "value": "About 430 treated to prevent one symptomatic VTE, and 856 to cause one major bleed (from risk differences of −0.24 and 0.13 percentage points). The primary outcome itself was not significant.",
          "src": [
            "N1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Started at discharge (or the next day) and taken for 45 days with or without food: rivaroxaban 10 mg once daily if CrCl was 50 mL/min or more, or 7.5 mg once daily if CrCl was 30 to below 50 mL/min, vs placebo.",
          "src": [
            "D1"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The XARELTO label's dosing for acutely ill medical patients is the in-hospital-start regimen studied in MAGELLAN: 10 mg once daily in hospital and after discharge for a total of 31 to 39 days, in patients not at high risk of bleeding with CrCl 15 mL/min or more.",
          "src": [
            "L1",
            "L2"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Enrollment",
          "value": "12,024 patients randomized at 671 centers in 36 countries, June 2014 to January 2018; 12,019 in the intention-to-treat analysis.",
          "src": [
            "C1",
            "C2"
          ]
        },
        {
          "label": "Design",
          "value": "Double-blind, placebo-controlled, 1:1, stratified by country and CrCl; contacts at about days 7, 21 and 45; blinded adjudication of VTE, bleeding, MI, stroke and deaths.",
          "src": [
            "C3",
            "C4"
          ]
        },
        {
          "label": "Sample size",
          "value": "Event-driven target of 161 primary events (about 8000 patients); raised to 12,000 when blinded event rates were low, and stopped before 161 events.",
          "src": [
            "C5",
            "LM1"
          ]
        },
        {
          "label": "Adherence",
          "value": "Permanent discontinuation before day 45 in 8.9%; temporary interruption 2.9% vs 3.1%; more than 90% compliance in 93.4% vs 93.1%.",
          "src": [
            "C2",
            "C6"
          ]
        }
      ],
      "funding": {
        "text": "Supported by Janssen Research and Development. An executive committee with the sponsor designed and oversaw the trial; a sponsor-paid contract research organization collected the data, and the sponsor did the statistical analysis with the executive committee.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "The placebo-group event rate was 1.1%, not the expected 2.5%, despite IMPROVE and d-dimer enrichment, and enrollment stopped before the 161 planned primary events.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "VTE-related death included sudden deaths where PE could not be ruled out; the authors say this definition probably included deaths not due to PE.",
          "src": [
            "LM2",
            "LM1"
          ]
        },
        {
          "text": "The authors list possible underdosing of patients with moderate renal impairment (the 7.5 mg stratum) as a limitation.",
          "src": [
            "LM1",
            "D1"
          ]
        },
        {
          "text": "Not all screened patients were recorded; the authors cite earlier studies suggesting the entry criteria fit about 25 to 30% of hospitalized medical patients.",
          "src": [
            "LM1"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.1122 (PDF p.5), Table 1",
        "quote": "Rivaroxaban (N = 6007) / Placebo (N = 6012). Mean age — yr 69.7 / 69.7. Age ≥75 yr — no. (%) 2154 (35.9) / 2140 (35.6). Male sex — no. (%) 3130 (52.1) / 3154 (52.5). White race 5782 (96.3) / 5808 (96.6). 30 to <50 ml/min 1098 (18.3) / 1099 (18.3). Heart failure 2435/6003 (40.6) / 2399/6011 (39.9). Respiratory insufficiency or exacerbation of COPD 1575/6003 (26.2) / 1611/6011 (26.8). Ischemic stroke 860/6003 (14.3) / 866/6011 (14.4). Infectious disease 1048/6003 (17.5) / 1045/6011 (17.4). Mean duration of index hospitalization — days 6.7 / 6.7. ICU or CCU stay 3260 (54.3) / 3240 (53.9). Modified IMPROVE VTE risk score ≥4 2019 (33.6) / 2075 (34.5). d-Dimer level more than twice the upper limit of the normal range 4226 (70.4) / 4239 (70.5). Aspirin use 3159 (52.6) / 3046 (50.7). Thienopyridine use 360 (6.0) / 388 (6.5)."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.1123 (PDF p.6), Table 2",
        "quote": "Rivaroxaban / Placebo / Hazard Ratio (95% CI). Symptomatic VTE or VTE-related death 50/6007 (0.83) / 66/6012 (1.10) / 0.76 (0.52–1.09); P = 0.14. Creatinine clearance ≥50 ml/min, 10-mg dose 32/4909 (0.65) / 48/4913 (0.98) / 0.67 (0.43–1.04). Creatinine clearance 30 to <50 ml/min, 7.5-mg dose 18/1098 (1.64) / 18/1099 (1.64) / 1.00 (0.52–1.92). VTE-related death 43/6007 (0.72) / 46/6012 (0.77) / 0.93 (0.62–1.42). Symptomatic VTE 11/6007 (0.18) / 25/6012 (0.42) / 0.44 (0.22–0.89). Symptomatic VTE or death from any cause 78/6007 (1.30) / 107/6012 (1.78) / 0.73 (0.54–0.97). Death from any cause 71/6007 (1.18) / 89/6012 (1.48) / 0.80 (0.58–1.09). The confidence intervals have not been adjusted, and inferences drawn from the intervals may not be reproducible."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.1123 (PDF p.6), Table 2, Safety outcomes",
        "quote": "Principal safety outcome: major bleeding 17/5982 (0.28) / 9/5980 (0.15) / 1.88 (0.84–4.23). Fatal 2/5982 (0.03) / 0/5980. Nonmajor clinically relevant bleeding 85/5982 (1.42) / 51/5980 (0.85) / 1.66 (1.17–2.35)."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main p.1123 (PDF p.6), Results, Efficacy Outcomes",
        "quote": "The difference in risk (rivaroxaban minus placebo) was −0.27 percentage points (95% CI, −0.61 to 0.08). ... Since superiority was not established in the primary efficacy analysis"
      },
      {
        "id": "S1",
        "doc": "supp",
        "locus": "Supplementary Appendix p.24 (PDF p.24), Figure S1 (subgroups of primary efficacy endpoint)",
        "quote": "Rivaroxaban n/N (%) / Placebo n/N (%) / HR and 95% CIs. Age >= 75: 25/2154 (1.2) / 34/2140 (1.6) / 0.73 (0.43, 1.22). Geographic region: North America 0/166 (0.0) / 3/168 (1.8); Eastern Europe 41/4985 (0.8) / 51/4988 (1.0) / 0.80 (0.53, 1.21).",
        "note": "Image-only figure; values read from 110- and 250-dpi renders (img/mariner-s1-24.png, img/mariner-s1-crop.png, img/mariner-s1-hr.png). The figure lists 48/4912 for placebo CrCl >= 50 where Table 2 gives 48/4913; the card uses Table 2."
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main p.1123 (PDF p.6), Efficacy Outcomes; p.1124 (PDF p.7), Safety Outcomes",
        "quote": "There were no significant interactions between subgroups and trial regimen. ... There were no significant interactions between the trial regimen and any subgroup variable, with the exception of the duration of the index hospitalization (P = 0.02) and in-hospital receipt of thromboprophylaxis (P = 0.03)."
      },
      {
        "id": "N1",
        "doc": "main",
        "locus": "Main p.1125 (PDF p.8), Discussion",
        "quote": "it was associated with fewer symptomatic venous thromboembolic events than placebo (risk difference, −0.24 percentage points). The incidence of major bleeding during treatment with rivaroxaban was low (0.28%; difference in risk vs. placebo, 0.13 percentage points). These differences in risk suggest that the number of patients needed to treat to prevent one symptomatic venous thromboembolism event is 430, whereas the number needed to cause one major bleed is 856."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main pp.1119–1120 (PDF pp.2–3), Trial Regimen and Follow-up",
        "quote": "Randomization was performed on the day of discharge from the hospital or the next day ... The rivaroxaban regimen was 10 mg once daily for patients with a creatinine clearance of at least 50 ml per minute or 7.5 mg once daily for patients with a creatinine clearance of at least 30 but less than 50 ml per minute. The first dose of rivaroxaban or placebo was given as soon as possible after randomization and not later than the next day. The trial agent was taken with or without food for 45 days."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.1122 (PDF p.5), Results, Patients and Trial Regimen",
        "quote": "From June 2014 through January 2018, a total of 12,024 patients underwent randomization at 671 centers in 36 countries."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main p.1121 (PDF p.4), Figure 1; pp.1122–1123 (PDF pp.5–6), Results",
        "quote": "12,019 Patients were included in the intention-to-treat analysis ... Permanent discontinuation of rivaroxaban or placebo before 45 days occurred in 8.9% of patients (Fig. 1). Temporary interruption of the regimen occurred in 176 patients (2.9%) assigned to rivaroxaban and in 183 patients (3.1%) assigned to placebo."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main pp.1119–1120 (PDF pp.2–3), Trial Design and Oversight; Trial Regimen and Follow-up",
        "quote": "The Medically Ill Patient Assessment of Rivaroxaban versus Placebo in Reducing Post-Discharge Venous Thrombo-Embolism Risk (MARINER) trial was a randomized, double-blind, placebocontrolled, multinational clinical trial. ... Patients were randomly assigned in a 1:1 ratio to receive either rivaroxaban or placebo. ... with stratification according to country and creatinine clearance ... All the patients were contacted at approximately 7 days (range, 5 to 12), 21 days (range, 18 to 28), and 45 days (range, 45 to 49) after randomization"
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main p.1120 (PDF p.3), Outcome Measures",
        "quote": "A clinical events committee, the members of which were unaware of the trial-group assignments, adjudicated all suspected episodes of venous thromboembolism, bleeding, myocardial infarction, and stroke and all deaths"
      },
      {
        "id": "C5",
        "doc": "main",
        "locus": "Main pp.1120–1121 (PDF pp.3–4), Statistical Analysis",
        "quote": "The sample size was event-driven, with a targeted total number of events of the primary efficacy outcome of 161 ... We estimated that a total of approximately 8000 patients would be needed in order to observe 161 events ... the protocol was amended to increase the maximum number of patients enrolled to 12,000."
      },
      {
        "id": "C6",
        "doc": "supp",
        "locus": "Supplementary Appendix p.11 (PDF p.11), Table S3",
        "quote": "Treatment compliance >90%, n (%) 5589 (93.4) / 5568 (93.1)."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.1119 (PDF p.2), Trial Design and Oversight; p.1126 (PDF p.9)",
        "quote": "An executive committee in collaboration with the sponsor (Janssen Research and Development) was responsible for the trial design, protocol, and oversight and served as the writing committee. ... The data were collected by a contract research organization (Parexel) that was paid by the sponsor. ... The sponsor performed the statistical analysis in collaboration with the executive committee. ... Supported by Janssen Research and Development."
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main pp.1126–1127 (PDF pp.9–10), Discussion",
        "quote": "Despite the use of a validated risk score and elevated d-dimer levels to enrich the rate of primary events, the incidence in the placebo group was 1.1% rather than the expected 2.5%. ... The low incidence prompted the decision to stop enrollment before accumulation of the prespecified 161 patients with primary events. Other limitations included the difficulty in defining venous thromboembolism–related death and the possible underdosing of patients with moderate renal impairment. In this trial, we did not record all the patients who were assessed for inclusion ... our inclusion criteria would represent approximately 25 to 30% of all hospitalized medical patients."
      },
      {
        "id": "LM2",
        "doc": "main",
        "locus": "Main pp.1125–1126 (PDF pp.8–9), Discussion",
        "quote": "The broader definition we used probably included some deaths that were not due to pulmonary embolism"
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "XARELTO label (DailyMed setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Highlights (Dosage and Administration, 2.1) and Section 2.1, Table 1",
        "quote": "Prophylaxis of VTE in Acutely Ill Medical Patients at Risk for Thromboembolic Complications Not at High Risk of Bleeding : 10 mg once daily, with or without food, in hospital and after hospital discharge for a total recommended duration of 31 to 39 days ( 2.1 ) ... Prophylaxis of VTE in Acutely Ill Medical Patients at Risk for Thromboembolic Complications Not at High Risk of Bleeding CrCl ≥15 mL/min 10 mg once daily, in hospital and after hospital discharge, for a total recommended duration of 31 to 39 days"
      },
      {
        "id": "L2",
        "doc": "label",
        "locus": "XARELTO label (DailyMed setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Section 14.5",
        "quote": "The efficacy and safety of XARELTO for prophylaxis of venous thromboembolism in acutely ill medical patients at risk for thromboembolic complications not at high risk of bleeding was evaluated in the MAGELLAN study"
      }
    ]
  },
  "magellan": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Median 71.0 years in both groups; 75 or older 38.3% vs 38.6%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Men",
          "value": "55.6% vs 52.7%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Reason for admission",
          "value": "Infectious disease 45.8% vs 45.1%; heart failure 32.3% vs 32.4%; respiratory insufficiency 27.3% vs 28.7%; ischemic stroke 17.3% in both; active cancer 7.3% in both.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "Below 30 mL/min 2.0% vs 1.6%; 30 to below 50 mL/min 19.5% vs 19.9% (Cockcroft–Gault, day 1).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Hospital stay",
          "value": "Median 11.0 days in both groups.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Race",
          "value": "White 68.7% vs 67.7%; Asian 19.9% in both.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Eligibility",
          "value": "Age 40 or older, hospitalized for a specified acute medical illness for less than 72 hours before randomization, with reduced mobility.",
          "src": [
            "A2"
          ]
        }
      ],
      "endpoints": [
        {
          "arms": [
            "Rivaroxaban 10 mg (35 days)",
            "Enoxaparin 40 mg (10 days), then placebo"
          ],
          "unit": "no. (%); denominators differ by analysis population",
          "comparisons": [
            "Rivaroxaban vs enoxaparin"
          ],
          "rows": [
            {
              "label": "Primary VTE composite, day 10 (per-protocol)",
              "values": [
                "78/2938 (2.7)",
                "82/2993 (2.7)"
              ],
              "effects": [
                "RR 0.97 (95% CI 0.71–1.31); P=0.003 for noninferiority"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Primary VTE composite, day 35 (modified ITT)",
              "values": [
                "131/2967 (4.4)",
                "175/3057 (5.7)"
              ],
              "effects": [
                "RR 0.77 (95% CI 0.62–0.96); P=0.02"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Primary VTE composite, days 11 to 35",
              "values": [
                "72/2934 (2.5)",
                "114/3017 (3.8)"
              ],
              "effects": [
                "RR 0.65 (95% CI 0.49–0.87); P=0.004"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "VTE-related death, day 35",
              "values": [
                "19 (0.6)",
                "30 (1.0)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Death from any cause, day 35",
              "values": [
                "159/3096 (5.1)",
                "153/3169 (4.8)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Clinically relevant bleeding, day 10",
              "values": [
                "111/3997 (2.8)",
                "49/4001 (1.2)"
              ],
              "effects": [
                "RR 2.3 (95% CI 1.63–3.17); P<0.001"
              ],
              "src": [
                "E4"
              ]
            },
            {
              "label": "Clinically relevant bleeding, day 35",
              "values": [
                "164/3997 (4.1)",
                "67/4001 (1.7)"
              ],
              "effects": [
                "RR 2.5 (95% CI 1.85–3.25); P<0.001"
              ],
              "src": [
                "E4"
              ]
            },
            {
              "label": "Major bleeding, day 35",
              "values": [
                "43 (1.1)",
                "15 (0.4)"
              ],
              "effects": [
                "RR 2.9 (95% CI 1.60–5.15); P<0.001"
              ],
              "src": [
                "E4"
              ]
            },
            {
              "label": "Fatal bleeding, day 35",
              "values": [
                "7 (0.2)",
                "1 (<0.1)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E4"
              ]
            },
            {
              "label": "Net clinical benefit or harm, day 35",
              "values": [
                "286/3042 (9.4)",
                "240/3082 (7.8)"
              ],
              "effects": [
                "RR 1.21 (95% CI 1.03–1.43); P=0.02"
              ],
              "src": [
                "E3"
              ]
            }
          ],
          "note": "Primary composite: asymptomatic proximal DVT, symptomatic DVT, symptomatic nonfatal PE or VTE-related death. Clinically relevant bleeding is major or clinically relevant nonmajor bleeding (safety population). Net clinical benefit or harm at day 10 also favored enoxaparin: 216/3266 (6.6%) vs 151/3291 (4.6%), RR 1.44 (95% CI 1.18–1.77). Relative risks were not given for components or death.",
          "noteSrc": [
            "E3",
            "E4"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Age 75 or older",
          "value": "Day 35 primary outcome 60/1084 (5.5%) vs 102/1149 (8.9%); clinically relevant bleeding 75/1530 (4.9%) vs 29/1548 (1.9%).",
          "src": [
            "S1",
            "S2"
          ]
        },
        {
          "label": "Active cancer",
          "value": "Day 35 primary outcome 20/202 (9.9%) vs 15/203 (7.4%) (interaction P=0.0741); clinically relevant bleeding 16/294 (5.4%) vs 5/290 (1.7%).",
          "src": [
            "S1",
            "S2"
          ]
        },
        {
          "label": "Other prespecified subgroups",
          "value": "No evidence of heterogeneity by subgroup for the day 35 primary outcome or for clinically relevant bleeding (age, sex and acute medical condition).",
          "src": [
            "S3"
          ]
        },
        {
          "label": "Patients not at high bleeding risk (label analysis)",
          "value": "After removing patients with bronchiectasis or pulmonary cavitation, active cancer, dual antiplatelet therapy, active gastroduodenal ulcer or bleeding in the previous three months (19.4%): day 35 primary outcome 94/2419 (3.9%) vs 143/2506 (5.7%), RR 0.68 (95% CI 0.53–0.88); major bleeding 22 (0.7%) vs 15 (0.5%); clinically relevant nonmajor bleeding 93 (2.9%) vs 34 (1.1%).",
          "src": [
            "L2",
            "L3"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Day 35 VTE composite",
          "value": "About 77 patients treated with extended rivaroxaban instead of enoxaparin then placebo to prevent one primary event (crude, from Table 2).",
          "src": [
            "N1"
          ]
        },
        {
          "label": "Day 35 clinically relevant bleeding",
          "value": "About 42 treated to cause one additional clinically relevant bleed (crude, from Table 4).",
          "src": [
            "N2"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Rivaroxaban 10 mg by mouth once daily for 35±4 days with subcutaneous placebo for 10±4 days, or subcutaneous enoxaparin 40 mg once daily for 10±4 days with oral placebo for 35±4 days.",
          "src": [
            "D1"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The XARELTO label lists 10 mg once daily, with or without food, in hospital and after discharge for a total of 31 to 39 days in acutely ill medical patients at risk for thromboembolic complications and not at high risk of bleeding, and lists avoiding use when CrCl is below 15 mL/min.",
          "src": [
            "L1"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Enrollment",
          "value": "8428 patients enrolled at 556 sites in 52 countries, December 2007 to July 2010; 8101 randomized (4050 vs 4051).",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Design",
          "value": "Double-blind, double-dummy, active-comparator trial; ultrasonography for asymptomatic DVT at day 10 and day 35; blinded central adjudication.",
          "src": [
            "D1",
            "C2"
          ]
        },
        {
          "label": "Not evaluable at day 35",
          "value": "Beyond 53 vs 50 patients who took no study drug, 1030 vs 944 more were excluded from the day 35 modified ITT analysis, mainly for lack of an adequate VTE assessment.",
          "src": [
            "C3"
          ]
        },
        {
          "label": "Statistics",
          "value": "Noninferiority at day 10 (relative-risk margin 1.5), superiority at day 35; 2876 evaluable patients per group for at least 90% power.",
          "src": [
            "C4"
          ]
        }
      ],
      "funding": {
        "text": "Bayer HealthCare Pharmaceuticals and Janssen Research and Development sponsored the trial; the sponsors collected and analyzed the data, and the steering committee designed and supervised the study.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "Asymptomatic proximal DVT found by routine ultrasonography made up most primary events (103 of 131 vs 133 of 175 at day 35); the authors note ultrasonography is not done routinely in medical patients.",
          "src": [
            "LM1",
            "E1"
          ]
        },
        {
          "text": "A substantial share of randomized patients could not be evaluated for the primary outcome; the authors say the effect of the missing data is not clear.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "Extended rivaroxaban did not lower death from any cause, and the prespecified net clinical benefit or harm outcome was more frequent with rivaroxaban at day 10 (RR 1.44) and day 35 (RR 1.21).",
          "src": [
            "LM2",
            "E3"
          ]
        },
        {
          "text": "The labeled population (not at high bleeding risk) comes from a label analysis that excluded the 19.4% of patients with high bleeding-risk features, who had an excess of bleeding with rivaroxaban.",
          "src": [
            "L2"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main p.518 (PDF p.6), Table 1",
        "quote": "Rivaroxaban (N = 4050) / Enoxaparin (N = 4051). Median age — yr 71.0 / 71.0. Male sex — no. (%) 2253 (55.6) / 2136 (52.7). Median duration of hospitalization — days 11.0 / 11.0. Creatinine clearance <30 ml/min 82 (2.0) / 64 (1.6); 30 to <50 ml/min 788 (19.5) / 807 (19.9). White 2784 (68.7) / 2744 (67.7). Asian 804 (19.9) / 806 (19.9). Infectious disease 1854 (45.8) / 1828 (45.1). Heart failure 1308 (32.3) / 1312 (32.4). Respiratory insufficiency 1105 (27.3) / 1163 (28.7). Ischemic stroke 699 (17.3) / 700 (17.3). Active cancer 296 (7.3) / 296 (7.3). Age ≥75 yr 1551 (38.3) / 1565 (38.6). Creatinine clearance levels were calculated with the use of the equation of Cockcroft and Gault. The values shown are day 1 levels."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main p.514 (PDF p.2), Patients, Treatments, and Follow-up",
        "quote": "Patients were eligible for the study if they were 40 years of age or older, had been hospitalized for a specified acute medical illness for less than 72 hours before randomization, and had reduced mobility."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main p.519 (PDF p.7), Table 2",
        "quote": "Day 10: Rivaroxaban (N = 2938) / Enoxaparin (N = 2993). Composite primary efficacy outcome 78 (2.7) / 82 (2.7), 0.97 (0.71– 1.31), P 0.003. Day 35: Rivaroxaban (N = 2967) / Enoxaparin–Placebo (N = 3057). Composite primary efficacy outcome 131 (4.4) / 175 (5.7), 0.77 (0.62– 0.96), P 0.02. Asymptomatic proximal DVT 103 (3.5) / 133 (4.4). VTE-related death 19 (0.6) / 30 (1.0)."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main p.516 (PDF p.4), Results, Efficacy Outcomes",
        "quote": "Primary efficacy outcome events between day 11 and day 35 occurred in 72 of 2934 patients (2.5%) who received ... and in 114 of 3017 patients (3.8%) who received enoxaparin followed by placebo (relative risk with rivaroxaban, 0.65; 95% CI, 0.49 to 0.87; P = 0.004)"
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main p.520 (PDF p.8), Table 3",
        "quote": "Day 35: Death from any cause 159/3096 (5.1) / 153/3169 (4.8). Net clinical benefit or harm: Day 10 216/3266 (6.6) / 151/3291 (4.6) 1.44 (1.18–1.77) <0.001; Day 35 286/3042 (9.4) / 240/3082 (7.8) 1.21 (1.03–1.43) 0.02."
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main p.521 (PDF p.9), Table 4",
        "quote": "Rivaroxaban (N = 3997) / Enoxaparin–Placebo (N = 4001). Clinically relevant bleeding: principal safety outcome at day 10 111 (2.8) / 49 (1.2) 2.3 (1.63–3.17) <0.001. Clinically relevant bleeding: principal safety outcome at day 35 164 (4.1) / 67 (1.7) 2.5 (1.85– 3.25) <0.001. Any major bleeding 43 (1.1) / 15 (0.4) 2.9 (1.60–5.15) <0.001. Fatal major bleeding 7 (0.2) / 1 (<0.1)."
      },
      {
        "id": "S1",
        "doc": "supp",
        "locus": "Supplementary Appendix p.6 (PDF p.7), Figure S1 (subgroups, primary efficacy outcome day 35)",
        "quote": "Rivaroxaban n/N (%) / Enoxaparin/placebo n/N (%) / P-value for heterogeneity. ≥75 years 60/1084 (5.5%) / 102/1149 (8.9). Active cancer Yes 20/202 (9.9%) / 15/203 (7.4%); P 0.0741.",
        "note": "Image-only figure; values read from 170- and 300-dpi renders (img/magellan-s-07.png, img/magellan-s1-crop.png)."
      },
      {
        "id": "S2",
        "doc": "supp",
        "locus": "Supplementary Appendix p.7 (PDF p.8), Figure S2 (subgroups, principal safety outcome day 35)",
        "quote": "Rivaroxaban n/N (%) / Enoxaparin/placebo n/N (%) / P-value for heterogeneity. ≥75 years 75/1530 (4.9%) / 29/1548 (1.9%). Active cancer Yes 16/294 (5.4%) / 5/290 (1.7%); P 0.6005.",
        "note": "Image-only figure; values read from 170- and 300-dpi renders (img/magellan-s-08.png, img/magellan-s2-crop.png)."
      },
      {
        "id": "S3",
        "doc": "main",
        "locus": "Main p.516 (PDF p.4), Efficacy Outcomes; p.520 (PDF p.8), Safety Outcomes; p.515 (PDF p.3), Statistical Analysis",
        "quote": "There was no evidence of heterogeneity according to subgroup with respect to the primary outcome at day 35 ... There was no evidence of heterogeneity according to subgroup with respect to clinically relevant bleeding at day 35 ... reported in subgroups defined according to age, sex, and acute medical condition."
      },
      {
        "id": "N1",
        "doc": "arithmetic",
        "locus": "Derived from Table 2 (Main p.519, PDF p.7)",
        "quote": "Composite primary efficacy outcome, day 35: 131 (4.4) / 175 (5.7).",
        "arithmetic": "5.7 − 4.4 = 1.3 percentage points; 100/1.3 = 76.9 (about 77). Crude proportions over 35 days, not from the paper."
      },
      {
        "id": "N2",
        "doc": "arithmetic",
        "locus": "Derived from Table 4 (Main p.521, PDF p.9)",
        "quote": "Clinically relevant bleeding at day 35: 164 (4.1) / 67 (1.7).",
        "arithmetic": "4.1 − 1.7 = 2.4 percentage points; 100/2.4 = 41.7 (about 42). Crude proportions, not from the paper."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main p.514 (PDF p.2), Patients, Treatments, and Follow-up",
        "quote": "Eligible patients were randomly assigned to receive subcutaneous enoxaparin, 40 mg once daily, for 10±4 days and oral placebo, once daily, for 35±4 days or to receive subcutaneous placebo, once daily, for 10±4 days and oral rivaroxaban, 10 mg once daily, for 35±4 days. The protocol called for ultrasonography to be performed in all patients for the detection of asymptomatic deep-vein thrombosis after the last dose of study medication or matching placebo was administered on day 10±4 and on day 35±4"
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main p.516 (PDF p.4), Results, Study Populations",
        "quote": "From December 2007 through July 2010, a total of 8428 patients were enrolled at 556 sites in 52 countries. Of these patients, 8101 underwent randomization: 4050 to the rivaroxaban group and 4051 to the enoxaparin group"
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main p.514 (PDF p.2), Study Oversight and Outcome Measures",
        "quote": "MAGELLAN was a randomized, double-blind, active-comparator–controlled, multinational clinical trial. ... All outcomes were assessed by an independent, central adjudication committee whose members were unaware of the study assignments."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main p.516 (PDF p.4), Results, Study Populations",
        "quote": "A total of 53 patients in the rivaroxaban group and 50 patients in the enoxaparin group did not receive the study medication and were excluded from the safety analyses. In the rivaroxaban group, an additional 765 patients were excluded from the modified intention-to-treat analysis at day 10 and 1030 at day 35, with the lack of an adequate assessment of venous thromboembolism as the main reason for exclusion. In the enoxaparin group, an additional 730 patients were excluded from the modified intention-to-treat analysis at day 10 and 944 at day 35."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main p.515 (PDF p.3), Statistical Analysis",
        "quote": "We estimated that with a sample of 2876 patients per group who could be evaluated for the coprimary efficacy outcomes, the study would have at least 90% power to determine both the noninferiority (for the day 10 analysis) and superiority (for the day 35 analysis) of rivaroxaban as compared with enoxaparin. ... The estimate of the sample size assumed a relative risk noninferiority margin of 1.5."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main p.514 (PDF p.2), Study Oversight",
        "quote": "The study was designed and supervised by the steering committee (see the Supplementary Appendix, available with the full text of this article at NEJM.org) and was sponsored by Bayer HealthCare Pharmaceuticals and Janssen Research and Development. ... The data were collected and analyzed by the sponsors."
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main p.522 (PDF p.10), Discussion",
        "quote": "One limitation of our trial was the inclusion of asymptomatic proximal deep-vein thrombosis, as detected on ultrasonography, as part of the primary efficacy outcome. Ultrasonography is not performed routinely in medical patients. ... Second, a substantial subgroup of patients who underwent randomization could not be evaluated for the primary outcome because they did not undergo"
      },
      {
        "id": "LM2",
        "doc": "main",
        "locus": "Main p.521 (PDF p.9), Discussion",
        "quote": "However, there was no reduction with rivaroxaban in the rate of death from any cause, and the incidence was similar in the two groups ... The prespecified analysis of net clinical benefit or harm did not show a benefit with rivaroxaban at either day 10 or day 35."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "XARELTO label (DailyMed setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Highlights (Dosage and Administration, 2.1) and Section 2.1, Table 1",
        "quote": "Prophylaxis of VTE in Acutely Ill Medical Patients at Risk for Thromboembolic Complications Not at High Risk of Bleeding : 10 mg once daily, with or without food, in hospital and after hospital discharge for a total recommended duration of 31 to 39 days ( 2.1 ) ... Prophylaxis of VTE in Acutely Ill Medical Patients at Risk for Thromboembolic Complications Not at High Risk of Bleeding CrCl ≥15 mL/min 10 mg once daily, in hospital and after hospital discharge, for a total recommended duration of 31 to 39 days Take with or without food CrCl <15 mL/min Avoid Use"
      },
      {
        "id": "L2",
        "doc": "label",
        "locus": "XARELTO label (DailyMed setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Section 14.5, Table 25",
        "quote": "Patients with bronchiectasis/pulmonary cavitation, active cancer, dual antiplatelet therapy or active gastroduodenal ulcer or any bleeding in the previous three months (19.4%) all had an excess of bleeding with XARELTO compared with enoxaparin/placebo. Therefore, patients meeting these criteria were excluded from the following analyses presented below. ... Events from Day 1 to Day 35, mITT analysis set XARELTO 10 mg N=2419 n (%) Enoxaparin 40 mg/placebo N=2506 n (%) RR (95% CI) Primary Composite Endpoint at Day 35 94 (3.9) 143 (5.7) 0.68 (0.53, 0.88)"
      },
      {
        "id": "L3",
        "doc": "label",
        "locus": "XARELTO label (DailyMed setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Section 6.1, Table 9",
        "quote": "XARELTO 10 mg N=3218 n (%) Enoxaparin 40 mg /placebo N=3229 n (%) Major bleeding ... 22 (0.7) 15 (0.5) ... Clinically relevant non-major bleeding events (CRNM) 93 (2.9) 34 (1.1)"
      }
    ]
  },
  "api-cat": {
    "detail": {
      "baseline": [
        {
          "label": "Randomized and setting",
          "value": "1766 patients at 121 centers in 11 countries, randomized October 11, 2018 to September 6, 2023: 866 to reduced-dose and 900 to full-dose apixaban. All randomized patients were in the intention-to-treat population.",
          "src": [
            "B1",
            "B2"
          ]
        },
        {
          "label": "Age and sex",
          "value": "Median age 69 years (interquartile range, 61 to 75); 766 patients (43.4%) were men. Mean age 67.2 vs 67.7 years; male sex 43.3% vs 43.4% (reduced vs full dose).",
          "src": [
            "B2",
            "B4"
          ]
        },
        {
          "label": "Body weight and kidney function",
          "value": "Mean body weight 75.7 kg in both arms; creatinine clearance under 50 ml/min in 115/864 (13.3%) vs 127/900 (14.1%).",
          "src": [
            "B4"
          ]
        },
        {
          "label": "Index VTE",
          "value": "Pulmonary embolism in 1334 patients (75.5%); lower-limb proximal deep-vein thrombosis without pulmonary embolism in 432 (24.5%). Symptomatic deep-vein thrombosis or pulmonary embolism 61.7% vs 65.3%; incidental pulmonary embolism 33.9% vs 31.0%; history of VTE 18.1% vs 18.9%.",
          "src": [
            "B2",
            "B4",
            "B5"
          ]
        },
        {
          "label": "Time since index event and prior anticoagulant",
          "value": "Median 8.0 months (interquartile range, 6.5 to 12.6) since the index event. In the 30 days before inclusion: DOAC 43.6%, low-molecular-weight heparin 54.8%, vitamin K antagonist 1.2%, fondaparinux 0.4%.",
          "src": [
            "B1",
            "B3"
          ]
        },
        {
          "label": "Cancer",
          "value": "Active cancer in 99.8% vs 99.7% (two and three patients were randomized in error); metastatic cancer 66.3% vs 64.9%. Most frequent primary sites among patients with active cancer: breast 22.7%, colon or rectum 15.2%, gynecologic system 12.1%, lung 11.3%.",
          "src": [
            "B4",
            "B6"
          ]
        },
        {
          "label": "Performance status",
          "value": "1631 of 1761 patients (92.6%) had an ECOG performance-status score of 0 or 1.",
          "src": [
            "B2"
          ]
        },
        {
          "label": "Treatment duration",
          "value": "Median 11.8 months overall (interquartile range, 8.3 to 12.1); 11.9 months (9.0 to 12.1) with reduced dose and 11.8 months (7.6 to 12.1) with full dose.",
          "src": [
            "B3"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "12-month outcomes (intention-to-treat)",
          "arms": [
            "Reduced-dose apixaban (2.5 mg twice daily)",
            "Full-dose apixaban (5.0 mg twice daily)"
          ],
          "unit": "patients, cumulative incidence %",
          "comparisons": [
            "Adjusted subhazard ratio (95% CI)"
          ],
          "rows": [
            {
              "label": "Primary efficacy outcome: fatal or nonfatal recurrent VTE",
              "values": [
                "18 (2.1)",
                "24 (2.8)"
              ],
              "effects": [
                "0.76 (0.41 to 1.41); P=0.001 for noninferiority; margin 2.00"
              ],
              "src": [
                "E1",
                "E4",
                "E6",
                "E10"
              ]
            },
            {
              "label": "Recurrent symptomatic VTE (component)",
              "values": [
                "17 (2.0)",
                "18 (2.1)"
              ],
              "effects": [
                "0.97 (0.50–1.88)"
              ],
              "src": [
                "E4"
              ]
            },
            {
              "label": "Incidental VTE (component)",
              "values": [
                "1 (0.1)",
                "6 (0.7)"
              ],
              "effects": [
                "Not reported"
              ],
              "src": [
                "E4"
              ]
            },
            {
              "label": "Recurrent major VTE (pulmonary embolism or proximal deep-vein thrombosis)",
              "values": [
                "17 (2.0)",
                "21 (2.4)"
              ],
              "effects": [
                "0.83 (0.44 to 1.57)"
              ],
              "src": [
                "E4",
                "E8",
                "E10"
              ]
            },
            {
              "label": "Key secondary outcome: clinically relevant bleeding (major or clinically relevant nonmajor)",
              "values": [
                "102 (12.1)",
                "136 (15.6)"
              ],
              "effects": [
                "0.75 (0.58 to 0.97); P=0.03 for superiority"
              ],
              "src": [
                "E2",
                "E5",
                "E6"
              ]
            },
            {
              "label": "Major bleeding",
              "values": [
                "24 (2.9)",
                "37 (4.3)"
              ],
              "effects": [
                "0.66 (0.40 to 1.10)"
              ],
              "src": [
                "E2",
                "E5"
              ]
            },
            {
              "label": "Major gastrointestinal bleeding",
              "values": [
                "12 (1.4)",
                "25 (2.9)"
              ],
              "effects": [
                "Not reported"
              ],
              "src": [
                "E5",
                "E3"
              ]
            },
            {
              "label": "Fatal bleeding",
              "values": [
                "2 (0.2)",
                "2 (0.2)"
              ],
              "effects": [
                "Not reported"
              ],
              "src": [
                "E5",
                "E3"
              ]
            },
            {
              "label": "Clinically relevant nonmajor bleeding",
              "values": [
                "84 (10.0)",
                "107 (12.3)"
              ],
              "effects": [
                "0.79 (0.59 to 1.05)"
              ],
              "src": [
                "E3",
                "E5"
              ]
            },
            {
              "label": "Death from any cause",
              "values": [
                "148 (17.7)",
                "168 (19.6)"
              ],
              "effects": [
                "0.96 (0.86–1.06), hazard ratio"
              ],
              "src": [
                "E7",
                "E6"
              ]
            },
            {
              "label": "Net clinical benefit composite: recurrent symptomatic VTE, major bleeding or death from any cause",
              "values": [
                "167 (19.9)",
                "191 (22.1)"
              ],
              "effects": [
                "0.96 (0.87 to 1.07), hazard ratio"
              ],
              "src": [
                "E7",
                "E9",
                "E6"
              ]
            },
            {
              "label": "Major VTE or major bleeding (post hoc)",
              "values": [
                "41 (5.2)",
                "55 (6.8)"
              ],
              "effects": [
                "0.96 (0.87–1.06), as printed"
              ],
              "src": [
                "E7",
                "E6"
              ]
            }
          ],
          "note": "Percentages are cumulative incidences that account for competing risks, so they may not equal counts divided by group size. The upper bound of the 95% CI for the primary outcome (1.41) was below the noninferiority margin of 2.00. The key secondary outcome was tested for superiority only after noninferiority was shown in both the intention-to-treat and per-protocol populations. Confidence intervals for secondary outcomes, including major bleeding, are not adjusted for multiplicity. Six patients in the reduced-dose group and eight in the full-dose group had both a major and a clinically relevant nonmajor bleed. Table 2 prints 0.96 (0.87–1.06) for the post hoc composite of major VTE or major bleeding, almost the same as the 0.96 (0.86–1.06) printed for death from any cause; the main text does not discuss this row, so it is shown as printed. Per-protocol results are in the supplement, which was not available.",
          "noteSrc": [
            "E1",
            "E6",
            "S1",
            "S2",
            "E7"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Prespecified subgroups",
          "value": "Prespecified subgroup analyses assessed homogeneity of the treatment effect for the primary efficacy outcome and the key secondary safety outcome. The Discussion says results were similar across the subgroups; the forest plots are in the supplement, which was not available. Subgroup intervals were not adjusted for multiplicity.",
          "src": [
            "S1",
            "S3",
            "S2",
            "E3"
          ]
        },
        {
          "label": "Analysis populations",
          "value": "Intention-to-treat: all 1766 randomized patients (866 vs 900). Per-protocol: 755 vs 765; exclusions were 111 (5 did not receive trial treatment, 21 did not meet inclusion criteria, 85 discontinued trial treatment for more than 30 consecutive days) and 135 (10, 24 and 101).",
          "src": [
            "S1",
            "B2",
            "S4"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Oral apixaban 2.5 mg twice daily (reduced dose) or 5.0 mg twice daily (full dose) for 12 months, after at least 6 months of treatment with a low-molecular-weight heparin, DOAC or vitamin K antagonist. Each patient received an active tablet plus a matching placebo tablet twice daily to keep blinding. Patients on a vitamin K antagonist at inclusion needed an international normalized ratio of 2 or below before starting.",
          "src": [
            "B1",
            "C2",
            "C3",
            "D1"
          ]
        },
        {
          "label": "U.S. label (ELIQUIS, v39, effective 2026-08-17)",
          "text": "The label indication for reducing recurrent DVT and PE covers adult patients following initial therapy and does not name cancer separately. For treatment of DVT and PE the label lists 10 mg twice daily for the first 7 days, then 5 mg twice daily; for reducing recurrence it lists 2.5 mg twice daily after at least 6 months of treatment for DVT or PE.",
          "src": [
            "L1",
            "L2"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Design and blinding",
          "value": "International, prospective, double-blind, noninferiority trial with blinded central adjudication of outcome events and causes of death; double-dummy tablets. Randomization was central, 1:1, stratified by trial center, index event and site of cancer.",
          "src": [
            "C1",
            "D1",
            "C2"
          ]
        },
        {
          "label": "Eligibility",
          "value": "Active cancer with proximal lower-limb deep-vein thrombosis or symptomatic or incidental pulmonary embolism, at least 6 months of anticoagulation completed, and no objectively documented symptomatic recurrence during that treatment.",
          "src": [
            "C3"
          ]
        },
        {
          "label": "Noninferiority margin",
          "value": "Margin of 2.00 for the upper boundary of the 95% CI of the subhazard ratio. It was based on AMPLIFY-EXT: preserving 50% of an estimated 7.4 percentage point effect over placebo gave an upper boundary of 1.92, rounded to 2.00.",
          "src": [
            "E11"
          ]
        },
        {
          "label": "Sample size",
          "value": "Planned 1722 patients (861 per group, 65 events) for 80% power at a one-sided type I error of 2.5%, assuming 4% annual recurrence with the full dose and up to 10% withdrawal or loss to follow-up. 1766 were randomized.",
          "src": [
            "C4",
            "B2"
          ]
        },
        {
          "label": "Follow-up",
          "value": "Visits at enrollment and at 1, 3, 6, 9, 12 and 13 months, plus visits for suspected recurrence. 861 patients received reduced-dose apixaban and 890 received full-dose apixaban.",
          "src": [
            "C5",
            "C6"
          ]
        }
      ],
      "funding": {
        "text": "Managed by Assistance Publique-Hopitaux de Paris and funded by the Bristol-Myers Squibb-Pfizer Alliance, which provided apixaban in bulk free of charge. The paper states the funder had no role in design, conduct, data handling or the manuscript. ClinicalTrials.gov NCT03692065.",
        "src": [
          "F1",
          "F2"
        ]
      },
      "limitations": [
        {
          "text": "The authors note that no data on race and ethnic group were collected, so there are no data on treatment effects by ethnic group.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "The authors note that the trial covers 12 months of extended therapy, so the efficacy and safety of longer treatment remain uncertain.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "The authors note that recurrence was lower than anticipated, which could relate to inclusion of incidental VTE and the mix of tumor sites, such as breast cancer.",
          "src": [
            "LM2"
          ]
        },
        {
          "text": "The per-protocol results cited by the paper are in the supplement, which was not available for this record. The authors describe the double-blind design with independent central adjudication as a strength.",
          "src": [
            "E1",
            "LM3"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "B1",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Abstract, Methods and Results (PDF p.2)",
        "quote": "We conducted a randomized, double-blind, noninferiority trial with blinded central outcome adjudication. Consecutive patients with active cancer and proximal deepvein thrombosis or pulmonary embolism who had completed at least 6 months of anticoagulant therapy were randomly assigned in a 1:1 ratio to receive oral apixaban at a reduced (2.5 mg) or full (5.0 mg) dose twice daily for 12 months. ... A total of 1766 patients underwent randomization at a median time since the index event of 8.0 months (interquartile range, 6.5 to 12.6); 866 patients were assigned to the reduced-dose group, and 900 to the full-dose group. The median treatment duration was 11.8 months (interquartile range, 8.3 to 12.1)."
      },
      {
        "id": "B2",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Results section, Patients and Treatments (PDF p.5)",
        "quote": "From October 11, 2018, to September 6, 2023, a total of 1766 patients underwent randomization at 121 centers in 11 countries and were included in the intention-to-treat population (Fig. 1, and see the Supplementary Appendix). A total of 866 patients were assigned to the reduced-dose group and 900 to the full-dose group. ... The median age of the patients was 69 years (interquartile range, 61 to 75), and 766 patients (43.4%) were men. ... A total of 1631 of 1761 patients (92.6%) had an Eastern Cooperative Oncology Group performance-status score of 0 or 1 (scale, 0 to 5, with higher scores indicating greater disability). The index event was a lower-limb proximal deep-vein thrombosis without pulmonary embolism in 432 patients (24.5%) and pulmonary embolism in 1334 patients (75.5%)."
      },
      {
        "id": "B3",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Results section, Patients and Treatments (Section Results, spans two PDF pages)",
        "quote": "The median time since the diagnosis of the index venous thromboembolism was 8.0 months (inter- ... quartile range, 6.5 to 12.6). During the 30 days before inclusion, 770 patients (43.6%) received anticoagulant treatment with a direct oral anticoagulant, 967 (54.8%) received low-molecularweight heparin, 22 (1.2%) received a vitamin K antagonist, and 7 (0.4%) received fondaparinux. The median duration of treatment in the over- all trial population was 11.8 months (interquartile range, 8.3 to 12.1), with a median of 11.9 months (interquartile range, 9.0 to 12.1) in the reduceddose group and 11.8 months (interquartile range, 7.6 to 12.1) in the full-dose group."
      },
      {
        "id": "B4",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Table 1, Demographic and Clinical Characteristics of the Patients at Baseline (PDF p.7)",
        "quote": "Age — yr 67.2±11.0 67.7±11.4 ... Male sex — no. (%) 375 (43.3) 391 (43.4) ... Body weight — kg 75.7±16.3 75.7±16.4 ... Creatinine clearance <50 ml/min — no./total no. (%) 115/864 (13.3) 127/900 (14.1) ... History of venous thromboembolism — no. (%) 157 (18.1) 170 (18.9) ... Active cancer — no. (%)‡ 864 (99.8) 897 (99.7) ... Metastatic 574 (66.3) 584 (64.9) ... Plus–minus values are means ±SD. ... Active cancer was an inclusion criterion, but two patients in the reduced-dose group and three in the full-dose group underwent randomization in error."
      },
      {
        "id": "B5",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Table 1, Demographic and Clinical Characteristics of the Patients at Baseline (PDF p.7)",
        "quote": "Symptomatic deep-vein thrombosis or pulmonary embolism 528/856 (61.7) 580/888 (65.3) Incidental pulmonary embolism 290/856 (33.9) 275/888 (31.0) ... Incidental deep-vein thrombosis only 38/856 (4.4) 33/888 (3.7) ... Breast 199 (23.0) 202 (22.4) ... Prostate 77 (8.9) 87 (9.7) ... Colon or rectum 123 (14.2) 148 (16.4) ... Lung 99 (11.4) 100 (11.1)"
      },
      {
        "id": "B6",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Results section, Patients and Treatments (PDF p.5)",
        "quote": "Among patients with active cancer, the most frequent sites of the primary cancer were the breast (in 22.7% of the patients), colon or rectum (in 15.2%), gynecologic system (in 12.1%), and lung (in 11.3%) (Table S1 in the Supplementary Appendix)."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Results section, Primary Efficacy Outcome and Key Secondary Safety Outcome (PDF p.8)",
        "quote": "In the intention-to-treat analysis, recurrent venous thromboembolism (the primary outcome) occurred in 18 patients (cumulative incidence, 2.1%) in the reduced-dose group and in 24 patients (cumulative incidence, 2.8%) in the full-dose group (adjusted subhazard ratio, 0.76; 95% confidence interval [CI], 0.41 to 1.41; P = 0.001 for noninferiority; prespecified noninferiority margin, 2.00) (Table 2 and Fig. 2A). Results of the per-protocol analyses are shown in Table S4 and Figure S1."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Results section, Primary Efficacy Outcome and Key Secondary Safety Outcome (PDF p.8)",
        "quote": "Clinically relevant bleeding (the key secondary outcome) occurred in 102 patients (cumulative incidence, 12.1%) in the reduced-dose group and in 136 patients (cumulative incidence, 15.6%) in the full-dose group (adjusted subhazard ratio, 0.75; 95% CI, 0.58 to 0.97; P = 0.03 for superiority) (Table 2 and Fig. 2B). Major bleeding occurred in 24 patients (cumulative incidence, 2.9%) in the reduced-dose group and in 37 patients (cumulative incidence, 4.3%) in the full-dose group (adjusted subhazard ratio, 0.66; 95% CI, 0.40 to 1.10)."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Results section, Primary Efficacy Outcome and Key Secondary Safety Outcome (PDF p.8)",
        "quote": "Major gastrointestinal bleeding occurred in 37 patients (upper gastrointestinal bleeding in 6 patients in the reduced-dose group and in 13 in the full-dose group; lower gastrointestinal bleeding in 7 and 13 patients, respectively; 2 patients [1 in each group] had both upper and lower gastrointestinal bleeding). Two bleeding episodes in each group were fatal. Clinically relevant nonmajor bleeding occurred in 84 patients (cumulative incidence, 10.0%) in the reduced-dose group and in 107 patients (cumulative incidence, 12.3%) in the full-dose group (adjusted subhazard ratio, 0.79; 95% CI, 0.59 to 1.05). Subgroup analyses of recurrent venous thromboembolism and clinically relevant bleeding are shown in Figures S4, S5, and S6."
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Table 2, Clinical Outcomes during the Trial Period (PDF p.9)",
        "quote": "Primary efficacy outcome: recurrent venous thromboembolism† 18 (2.1) 24 (2.8) 0.76 (0.41–1.41) 0.001 Recurrent symptomatic venous thromboembolism 17 (2.0) 18 (2.1) 0.97 (0.50–1.88) ... Lower-limb deep-vein thrombosis‡ 8 (0.9) 6 (0.7) ... Pulmonary embolism 9 (1.1) 10 (1.2) ... Fatal pulmonary embolism 0 0 ... Unexplained sudden death§ 3 (0.4) 2 (0.3) ... Incidental venous thromboembolism¶ 1 (0.1) 6 (0.7) ... Recurrent major venous thromboembolism‖ 17 (2.0) 21 (2.4) 0.83 (0.44–1.57)"
      },
      {
        "id": "E5",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Table 2, Clinical Outcomes during the Trial Period (PDF p.9)",
        "quote": "102 (12.1) 136 (15.6) 0.75 (0.58–0.97) 0.03 ... Major bleeding 24 (2.9) 37 (4.3) 0.66 (0.40–1.10) ... Fatal bleeding 2 (0.2) 2 (0.2) ... Major gastrointestinal bleeding 12 (1.4) 25 (2.9) ... Upper gastrointestinal bleeding 6 (0.7) 13 (1.5) ... Lower gastrointestinal bleeding 7 (0.8) 13 (1.5) ... Clinically relevant nonmajor bleeding 84 (10.0) 107 (12.3) 0.79 (0.59–1.05)"
      },
      {
        "id": "E6",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Table 2, Clinical Outcomes during the Trial Period, footnotes (PDF p.9)",
        "quote": "Percentages are the cumulative incidence and thus may not calculate as expected. The treatment effect was estimated as the subdistribution hazard ratio (subhazard ratio) with adjustment for the randomization strata, except for the analyses of death from any cause and the composite of recurrent symptomatic venous thromboembolism, major bleeding, or death from any cause, for which a hazard ratio is reported. The widths of confidence intervals for all the secondary outcomes have not been adjusted for multiplicity and cannot be used to infer treatment effects. ... The P value is for noninferiority (margin for the upper boundary of the 95% confidence interval, 2.00). ... Six patients in the reduced-dose group and eight in the full-dose group had both a major bleeding event and a clinically relevant nonmajor bleeding event during the 12-month follow-up period. The P value for the key secondary outcome is for superiority. ... The composite of major venous thromboembolism or major bleeding was assessed in a post hoc analysis; no statistical test was performed, although a subhazard ratio is provided."
      },
      {
        "id": "E7",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Table 2, Clinical Outcomes during the Trial Period (PDF p.9)",
        "quote": "Death from any cause 148 (17.7) 168 (19.6) 0.96 (0.86–1.06) ... Recurrent symptomatic venous thromboembolism, major bleeding, or death from any cause†† 167 (19.9) 191 (22.1) 0.96 (0.87–1.07) ... Major venous thromboembolism or major bleeding‡‡ 41 (5.2) 55 (6.8) 0.96 (0.87–1.06)"
      },
      {
        "id": "E8",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Results section, Secondary Outcomes (PDF p.8)",
        "quote": "The cumulative incidence of recurrent major venous thromboembolism was 2.0% in the reduceddose group and 2.4% in the full-dose group (subhazard ratio, 0.83; 95% CI, 0.44 to 1.57) (Table 2). Overall, the 12-month mortality was 18.7%. Death from any cause occurred in 148 patients (cumulative incidence, 17.7%) in the reduced-dose group and in 168 patients (cumulative incidence, 19.6%) ... in the full-dose group (Table 2 and Fig. S3). Most deaths were related to cancer (in 82.4% of the patients in the reduced-dose group and in 84.5% of those in the full-dose group) (Table S6). Five unexplained sudden deaths (in 3 patients in the reduced-dose group and in 2 in the full-dose group) occurred for which pulmonary embolism could not be ruled out. No objectively confirmed cases of fatal pulmonary embolism occurred."
      },
      {
        "id": "E9",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Results section, Secondary Outcomes (PDF p.8)",
        "quote": "The combined cumulative incidence of recurrent symptomatic venous thromboembolism, major bleeding, or death from any cause (net clinical benefit analysis) was 19.9% in the reduced-dose group and 22.1% in the full-dose group (hazard ratio, 0.96; 95% CI, 0.87 to 1.07) (Table 2). At least one serious adverse event occurred in 345 patients (39.8%) in the reduced-dose group and in 394 patients (43.8%) in the full-dose group (Table S7)."
      },
      {
        "id": "E10",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Methods section, Outcome Measures (PDF p.4)",
        "quote": "The primary efficacy outcome was centrally adjudicated fatal or nonfatal recurrent venous thromboembolism over the 12-month follow-up period. ... The key secondary outcome was clinically relevant bleeding, which was defined as a composite of adjudicated major or clinically relevant nonmajor bleeding during the 12-month followup period. Other efficacy outcomes included the components of the primary outcome and a composite of major recurrent venous thromboembolism (pulmonary embolism or proximal deep-vein thrombosis). Other safety outcomes included the components of the key secondary outcome, major bleeding, death from any cause, and adverse events. A composite of recurrent symptomatic venous thromboembolism, major bleeding, or death from any cause (net clinical benefit analysis) was also evaluated."
      },
      {
        "id": "E11",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Methods section, Statistical Analysis (PDF p.4)",
        "quote": "The trial hypothesis was that a 2.5-mg, twicedaily regimen of apixaban would be noninferior to a 5.0-mg, twice-daily regimen with respect to the primary outcome (recurrent venous thromboembolism) with a prespecified noninferiority margin of 2.00 for the upper boundary of the two-sided 95% confidence interval of the subdistribution hazard ratio (subhazard ratio). The noninferiority margin was based on the Apixaban after the Initial Management of Pulmonary Embolism and Deep Vein Thrombosis with FirstLine Therapy–Extended Treatment (AMPLIFY-EXT) trial,18 and we estimated that the risk of recurrent venous thromboembolism would be 7.4 percentage points lower with the 5.0-mg dose of apixaban than with placebo. Preserving 50% of this effect (3.7 percentage points) led to an upper boundary of 1.92 for the 95% confidence interval of the hazard ratio. A rounded margin of 2.00 was justified to ensure a safer treatment without compromising putative superiority over placebo."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Methods section, Statistical Analysis (PDF p.5)",
        "quote": "If noninferiority was shown for the primary outcome in the intention-to-treat and per-protocol populations, the superiority of the reduced dose to the full dose with respect to the key secondary outcome would then be tested by means of the prespecified hierarchical strategy. ... The intention-to-treat population included all the patients who had undergone randomization. The per-protocol population included all the patients who had undergone randomization, had received at least one dose of apixaban, and had not had any major protocol violations or deviations (see the protocol). ... Prespecified subgroup analyses to assess homogeneity of the treatment effect were conducted for both the primary efficacy outcome and the key secondary safety outcome."
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Methods section, Statistical Analysis (PDF p.5)",
        "quote": "Because the statistical analysis plan (available with the protocol) did not include a provision for correction for multiplicity when tests were conducted for additional secondary outcomes or according to subgroup, results are reported as point estimates with 95% confidence intervals. The widths of the confidence intervals for all the secondary outcomes have not been adjusted for multiplicity and should not be used to infer definitive treatment effects."
      },
      {
        "id": "S3",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Discussion section (PDF p.9)",
        "quote": "The incidence of major bleeding, including major apixaban than among those receiving the full gastrointestinal bleeding, appeared to be lower dose. Results were similar across the subgroups."
      },
      {
        "id": "S4",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Figure 1, Randomization, Treatment, and Follow-up of the Patients (PDF p.6)",
        "quote": "111 Were excluded from per-protocol population 5 Did not receive trial treatment 21 Did not meet inclusion criteria 85 Discontinued trial treatment for >30 consecutive days ... 135 Were excluded from per-protocol population 10 Did not receive trial treatment 24 Did not meet inclusion criteria 101 Discontinued trial treatment for >30 consecutive days ... 755 Were included in the per-protocol population ... 765 Were included in the per-protocol population"
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Methods section, Trial Design and Oversight (PDF p.3)",
        "quote": "We conducted this international, prospective, double-blind, noninferiority trial with blinded adjudication of outcome events, comparing apixaban at a dose of 2.5 mg twice daily with apixaban at a dose of 5.0 mg twice daily. ... A central adjudication committee whose members were unaware of the treatment assignments reviewed all suspected outcome events and causes of death. An independent data and safety monitoring board periodically reviewed trial safety."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Methods section, Randomization and Trial Intervention (PDF p.4)",
        "quote": "Patients were randomly assigned in a 1:1 ratio to a reduced-dose regimen of apixaban (2.5 mg twice daily) or a full-dose regimen (5.0 mg twice daily), with treatment administered for 12 months. Randomization was conducted centrally with the use of an interactive Web-response system with stratification according to trial center, index event (pulmonary embolism with or without deep-vein thrombosis vs. isolated proximal deep-vein thrombosis), and site of cancer (breast, prostate, colon or rectum, lung, or other)."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Methods section, Randomization and Trial Intervention (PDF p.3-4)",
        "quote": "Patients with active cancer20 (see the Supplementary Appendix for definitions) and venous thromboembolism (defined as proximal deep-vein thrombosis of the lower limb [popliteal or more proximal vein of the lower limb or inferior vena cava] or symptomatic or incidental pulmonary embolism in a segmental or larger pulmonary ... artery) who had completed at least 6 months of treatment with a low-molecular-weight heparin, direct oral anticoagulant, or vitamin K antagonist and were without objectively documented symptomatic recurrent events during this treatment period were eligible to participate."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Methods section, Statistical Analysis (PDF p.4-5, Section Statistical Analysis)",
        "quote": "We estimated that 1722 patients (861 patients per group, with a total of 65 events) would need to be enrolled for the trial to have 80% power to show noninferiority of the reduced apixaban dose to the full dose, at a one-sided type I error of 2.5%, assuming an estimated annual incidence of recurrent venous thromboembolism of 4% ... with the full apixaban dose ... and accounting for a maximum of 10% of the patients withdrawing or being lost to follow-up."
      },
      {
        "id": "C5",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Methods section, Randomization and Trial Intervention (PDF p.4), and Figure 1 (PDF p.6)",
        "quote": "Trial visits were scheduled at enrollment and at 1, 3, 6, 9, 12, and 13 months after randomization. Additional visits were scheduled in the event of suspected recurrent venous thromboembolism. ... 861 Received reduced-dose apixaban"
      },
      {
        "id": "C6",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Figure 1, Randomization, Treatment, and Follow-up of the Patients (PDF p.6)",
        "quote": "890 Received full-dose apixaban"
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Methods section, Randomization and Trial Intervention (PDF p.4)",
        "quote": "Patients who had been randomly assigned to the reduced-dose group received both a 2.5-mg tablet of apixaban and a placebo tablet matching the 5.0-mg dose twice daily; those who had been randomly assigned to the full-dose group received both a 5.0-mg tablet of apixaban and a placebo tablet matching the 2.5-mg dose twice daily. Patients who were being treated with a vitamin K antagonist at inclusion had to have a documented international normalized ratio of 2 or below before starting treatment. Patients, investigators, and the adjudication committee were unaware of the treatment assignments."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Section 1.5 (Reduction in the Risk of Recurrence of Deep Vein Thrombosis and Pulmonary Embolism)",
        "quote": "ELIQUIS is indicated to reduce the risk of recurrent deep vein thrombosis (DVT) and pulmonary embolism (PE) in adult patients following initial therapy."
      },
      {
        "id": "L2",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Section 2.1 (Recommended Dose in Adult Patients)",
        "quote": "Treatment of DVT and PE The recommended dose of ELIQUIS is 10 mg taken orally twice daily for the first 7 days of therapy. After 7 days, the recommended dose is 5 mg taken orally twice daily. Reduction in the Risk of Recurrence of DVT and PE The recommended dose of ELIQUIS is 2.5 mg taken orally twice daily after at least 6 months of treatment for DVT or PE"
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Methods section, Trial Design and Oversight (PDF p.3)",
        "quote": "The trial was managed by Assistance Publique–Hôpitaux de Paris (AP-HP) and was funded by the Bristol-Myers Squibb–Pfizer Alliance. ... The funder had no role in the trial design or conduct of the trial; in the collection, analysis, or interpretation of the data; or in the review or editing of the manuscript. The funder provided apixaban in bulk, free of charge; packaging of the drug and placebo tablets was the responsibility of AP-HP."
      },
      {
        "id": "F2",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Abstract, Conclusions (PDF p.2)",
        "quote": "Funded by the Bristol-Myers Squibb–Pfizer Alliance; API-CAT ClinicalTrials.gov number, NCT03692065."
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Discussion section (PDF p.10)",
        "quote": "Our trial has limitations. We have no data on treatment effects according to ethnic group; owing to legal constraints in France, no data were collected on race and ethnic group in this trial. Furthermore, the trial provides data over a period of 12 months of extended anticoagulant therapy, and the potential efficacy and safety of a longer duration of treatment therefore remain uncertain."
      },
      {
        "id": "LM2",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Discussion section (PDF p.10)",
        "quote": "The incidence of recurrent venous thrombo- ... embolism in this high-risk population receiving contemporary anticancer treatments was lower than anticipated; recurrent venous thromboembolism occurred in 2.1% of the patients receiving 2.5 mg of apixaban twice daily and in 2.8% of those receiving 5.0 mg of apixaban twice daily — a finding that could be related to the inclusion of patients with incidental venous thromboembolic events and different tumor primary sites (e.g., breast cancer)."
      },
      {
        "id": "LM3",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository; N Engl J Med 2025;392:1363-1373), Discussion section (PDF p.10)",
        "quote": "Regarding strengths, API-CAT was a randomized, double-blind trial with independent central adjudication of outcomes that included patients with a wide spectrum of cancers representative of current clinical practice."
      }
    ]
  },
  "select-d": {
    "detail": {
      "baseline": [
        {
          "label": "Randomized and setting",
          "value": "406 patients from 58 sites in the United Kingdom, recruited September 6, 2013 to December 22, 2016; 203 allocated to each arm. 2,060 patients were screened. Multicenter, randomized, open-label pilot trial.",
          "src": [
            "B1",
            "B2"
          ]
        },
        {
          "label": "Age and sex",
          "value": "Median age 67 years in both arms. Male sex 98 (48%) with dalteparin vs 116 (57%) with rivaroxaban.",
          "src": [
            "B3"
          ]
        },
        {
          "label": "Performance status",
          "value": "ECOG 0: 61 (30%) vs 58 (29%); ECOG 1: 95 (47%) vs 90 (44%); ECOG 2: 43 (21%) vs 52 (26%) (dalteparin vs rivaroxaban).",
          "src": [
            "B3"
          ]
        },
        {
          "label": "Cancer stage",
          "value": "Metastatic disease in 118 (58%) of each arm; early or locally advanced 79 (39%) vs 81 (40%); hematologic malignancy 6 (3%) vs 4 (2%).",
          "src": [
            "B3",
            "B5"
          ]
        },
        {
          "label": "Qualifying VTE",
          "value": "Symptomatic DVT or PE in 193 patients (48%); incidental PE in 213 (52%). By arm, incidental PE 105 (52%) vs 108 (53%); VTE high-risk tumor type 170 (84%) vs 169 (83%).",
          "src": [
            "B5",
            "B4"
          ]
        },
        {
          "label": "Anticoagulation and cancer treatment",
          "value": "Anticoagulation for the qualifying VTE before random assignment: 162 (80%) vs 158 (78%). Receiving cancer treatment: 142 (70%) vs 140 (69%); overall 282 patients (69%), of whom 83% (n = 233) were receiving chemotherapy.",
          "src": [
            "B4",
            "B5"
          ]
        },
        {
          "label": "Tumor types",
          "value": "Colorectal 47 (23%) vs 55 (27%), about 25% overall. Esophageal or gastroesophageal 19 (9%) vs 11 (5%).",
          "src": [
            "B4",
            "B5"
          ]
        },
        {
          "label": "Eligibility after randomization and treatment completion",
          "value": "11 randomized patients were later found ineligible (dalteparin 7, rivaroxaban 4) but were kept in the intention-to-treat analysis. 216 patients (54%) completed 6 months of trial treatment; death was the main reason for not completing.",
          "src": [
            "B6"
          ]
        },
        {
          "label": "Treatment duration and missed doses",
          "value": "Median treatment 5.8 months (interquartile range, 3.0-6.0) with dalteparin and 5.9 months (2.5-6.0) with rivaroxaban. 99 patients (24%) reported missing doses: 44 (22%) on dalteparin and 55 (27%) on rivaroxaban.",
          "src": [
            "B7"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "6-month outcomes (intention-to-treat; dalteparin vs rivaroxaban)",
          "arms": [
            "Dalteparin",
            "Rivaroxaban"
          ],
          "unit": "patients, or 6-month cumulative % (95% CI)",
          "comparisons": [
            "Hazard ratio, rivaroxaban vs dalteparin (95% CI)"
          ],
          "rows": [
            {
              "label": "Primary outcome: recurrent VTE within 6 months (patients)",
              "values": [
                "18",
                "8"
              ],
              "effects": [
                "See row below"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Primary outcome: 6-month cumulative VTE recurrence",
              "values": [
                "11% (7% to 16%)",
                "4% (2% to 9%)"
              ],
              "effects": [
                "0.43 (0.19 to 0.99)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "VTE recurrence allowing for death as a competing risk (Appendix Fig A1)",
              "values": [
                "9% (6% to 14%)",
                "4% (2% to 7%)"
              ],
              "effects": [
                "Not reported"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Major bleeding (patients)",
              "values": [
                "6",
                "11"
              ],
              "effects": [
                "See row below"
              ],
              "src": [
                "E4",
                "E6"
              ]
            },
            {
              "label": "6-month cumulative major bleeding",
              "values": [
                "4% (2% to 8%)",
                "6% (3% to 11%)"
              ],
              "effects": [
                "1.83 (0.68 to 4.96)"
              ],
              "src": [
                "E4"
              ]
            },
            {
              "label": "Clinically relevant nonmajor bleeding (patients)",
              "values": [
                "7",
                "25"
              ],
              "effects": [
                "See row below"
              ],
              "src": [
                "E5",
                "E6"
              ]
            },
            {
              "label": "6-month cumulative clinically relevant nonmajor bleeding",
              "values": [
                "4% (2% to 9%)",
                "13% (9% to 19%)"
              ],
              "effects": [
                "3.76 (1.63 to 8.69)"
              ],
              "src": [
                "E5"
              ]
            },
            {
              "label": "Deaths within 6 months (patients)",
              "values": [
                "56",
                "48"
              ],
              "effects": [
                "Not reported"
              ],
              "src": [
                "E7"
              ]
            },
            {
              "label": "Overall survival at 6 months",
              "values": [
                "70% (63% to 76%)",
                "75% (69% to 81%)"
              ],
              "effects": [
                "Not reported"
              ],
              "src": [
                "E7"
              ]
            }
          ],
          "note": "Pilot trial designed to estimate rates, not a formal superiority or noninferiority test; the authors state that it is unlikely the reduction in recurrence with rivaroxaban was by chance, because the 95% CI of the HR did not include 1.0. The primary outcome counted other sites of venous thrombosis as well as DVT and PE. Recurrent PE: dalteparin two symptomatic, six incidental and one fatal; rivaroxaban two symptomatic, one incidental and one fatal. Most major bleeds were gastrointestinal, and there were no CNS bleeds. One rivaroxaban patient had two clinically relevant nonmajor bleeds. No hazard ratio or P value is printed for the competing-risk estimates or for survival. In an exploratory analysis counting only DVT and PE, the authors say the 6-month recurrence rates were consistent with those in other trials; its numbers are not reported in the paper.",
          "noteSrc": [
            "C3",
            "E1",
            "S5",
            "E9",
            "E8",
            "E2",
            "E4",
            "E6",
            "E3",
            "E7"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Esophageal or gastroesophageal cancer",
          "value": "At the interim safety analysis of the first 220 patients, the monitoring committee noted a nonsignificant difference in major bleeding between arms in the 19 patients with esophageal or gastroesophageal junction cancer; these cancers were then excluded from enrollment as a precaution. In the final analysis, major bleeding was four (36%) of 11 with rivaroxaban vs one of 19 with dalteparin.",
          "src": [
            "S2",
            "E4"
          ]
        },
        {
          "label": "Major bleeding by tumor type (Table A3)",
          "value": "Table A3 prints one (5%) of 19 dalteparin patients with esophageal or gastroesophageal cancer with major bleeding, while the Results text prints one (11%) of 19. Colorectal cancer: major bleeding 4 (9%) of 47 vs 4 (7%) of 55; clinically relevant nonmajor bleeding 1 (2%) vs 6 (11%) (dalteparin vs rivaroxaban).",
          "src": [
            "S3",
            "S4",
            "E4"
          ]
        },
        {
          "label": "Predictors of recurrent VTE",
          "value": "Site of primary tumor predicted recurrence: stomach or pancreas vs other, HR 5.55 (95% CI, 1.97 to 15.66); lung, lymphoma, gynecologic or bladder vs other, HR 2.69 (1.11-6.53). Symptomatic VTE vs incidental PE: HR 2.78 (1.20 to 6.41). These are prognostic factors, not treatment-by-subgroup effects.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Incidental recurrent PE",
          "value": "Most recurrent PE cases in the dalteparin arm were incidental, found on computed tomography for tumor status; the authors say this did not seem to be the case for rivaroxaban and that the increased detection could be a chance occurrence.",
          "src": [
            "S5",
            "E2"
          ]
        }
      ],
      "dosing": [
        {
          "label": "Dalteparin in the trial",
          "text": "200 IU/kg subcutaneously once daily for the first 30 days, then 150 IU/kg once daily for 5 more months; total daily dose capped at 18,000 IU. The dose was adjusted or stopped for low platelet count and significant renal failure until recovery.",
          "src": [
            "D1"
          ]
        },
        {
          "label": "Rivaroxaban in the trial",
          "text": "15 mg orally with food twice daily for the first 3 weeks, then 20 mg once daily, for a total of 6 months. The protocol held rivaroxaban while platelet counts were below 50,000/mm3 and specified dose reduction or discontinuation for levels of renal impairment.",
          "src": [
            "D2"
          ]
        },
        {
          "label": "U.S. labels (XARELTO v65, 2026-09-10; FRAGMIN v29, 2026-12-08)",
          "text": "FRAGMIN is the label that names cancer VTE: it is indicated for extended treatment of symptomatic VTE in adult patients with cancer, beginning with initial treatment and continuing for six months, and lists 200 units/kg once daily for the first 30 days, then approximately 150 units/kg once daily in months 2 through 6, with a daily maximum of 18,000 units. The XARELTO label lists treatment of DVT and of PE, without a cancer-specific indication, at 15 mg twice daily with food for the first 21 days, then 20 mg once daily with food.",
          "src": [
            "L3",
            "L4",
            "L1",
            "L2"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Design and blinding",
          "value": "Randomized, open-label, multicenter pilot trial; central randomization at a one-to-one ratio by minimization, stratified by stage, baseline platelet count, type of VTE and tumor-type clotting risk. Trial staff, participants and investigators were not blinded.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Eligibility",
          "value": "Active cancer (solid or hematologic) with a first objectively confirmed symptomatic proximal lower-extremity DVT, symptomatic PE or incidental PE; age 18 years or older, weight 40 kg or more, ECOG performance status 2 or less, and adequate blood counts and liver and kidney function.",
          "src": [
            "C2"
          ]
        },
        {
          "label": "Outcome adjudication",
          "value": "The protocol did not specify central adjudication of suspected VTE events, but reported VTE events were adjudicated after completion by a central committee unaware of allocation. Bleeding events were adjudicated by an independent committee unaware of allocation.",
          "src": [
            "E8"
          ]
        },
        {
          "label": "Sample size and changes",
          "value": "Pilot planned for 530 patients to estimate 6-month recurrence within an 8% width of the 95% CI. On September 1, 2016 the second randomization (rivaroxaban vs placebo for duration) was closed with 92 patients recruited, and the sample size was reduced to 400, allowing estimates within a 95% CI of 9%. 406 were randomized.",
          "src": [
            "C3",
            "C4",
            "B2"
          ]
        },
        {
          "label": "Second randomization and follow-up",
          "value": "After about 5 months, patients with residual DVT on ultrasound or with an index PE could be randomized to 6 months of rivaroxaban or placebo. Patients were assessed every 3 months to month 12, then every 6 months to month 24.",
          "src": [
            "C5",
            "C4"
          ]
        }
      ],
      "funding": {
        "text": "Supported by an unrestricted educational grant from Bayer AG, which also provided rivaroxaban and placebo tablets. Dalteparin was supplied by the National Health Service.",
        "src": [
          "F1",
          "D1"
        ]
      },
      "limitations": [
        {
          "text": "The authors note slower than anticipated recruitment, a high mortality rate, and clinicians choosing not to enter many patients into the second randomization.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "The authors note that results reflect only 6 months of treatment and are not generalizable to longer treatment, and that the question of duration beyond 6 months was not answered.",
          "src": [
            "LM1",
            "LM2"
          ]
        },
        {
          "text": "The trial was open-label, and central adjudication of VTE events was not specified in the protocol; it was done after the study was completed.",
          "src": [
            "C1",
            "E8"
          ]
        },
        {
          "text": "The authors describe a three-fold relative increase in clinically relevant nonmajor bleeding with rivaroxaban and note such bleeds were not trivial, as they needed medical intervention, physician contact, drug interruption or discontinuation, or impaired daily activities.",
          "src": [
            "LM3"
          ]
        },
        {
          "text": "The authors conclude that rivaroxaban calls for particular caution in patients with esophageal cancer.",
          "src": [
            "LM4"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "B1",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Abstract, Patient and Methods and Results (PDF p.1)",
        "quote": "In this multicenter, randomized, open-label, pilot trial in the United Kingdom, patients with active cancer who had symptomatic pulmonary embolism (PE), incidental PE, or symptomatic lowerextremity proximal deep vein thrombosis (DVT) were recruited. Allocation was to dalteparin (200 IU/kg daily during month 1, then 150 IU/kg daily for months 2-6) or rivaroxaban (15 mg twice daily for 3 weeks, then 20 mg once daily for a total of 6 months). The primary outcome was VTE recurrence over 6 months. ... A total of 203 patients were randomly assigned to each group, 58% of whom had metastases."
      },
      {
        "id": "B2",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Results section, Patient Population (Section Results, spans PDF pages 3-4)",
        "quote": "Between September 6, 2013, and December 22, 2016, a total of 2,060 patients were screened, and 670 eligible patients were ... approached for participation; 264 patients declined random assignment (Fig 1). A total of 406 patients were recruited from 58 sites across the United Kingdom; 203 patients were allocated to each trial arm."
      },
      {
        "id": "B3",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Table 1, Patient Baseline Characteristics by Trial Arm (PDF p.4)",
        "quote": "Male sex 98 (48) 116 (57) ... Median 67 67 ... 0 61 (30) 58 (29) ... 1 95 (47) 90 (44) ... 2 43 (21) 52 (26) ... Early/locally advanced 79 (39) 81 (40) Metastatic 118 (58) 118 (58) Hematologic malignancy 6 (3) 4 (2)"
      },
      {
        "id": "B4",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Table 1, Patient Baseline Characteristics by Trial Arm (PDF p.4)",
        "quote": "Symptomatic VTE 98 (48) 95 (47) ... Incidental PE† 105 (52) 108 (53) ... VTE high-risk tumor type 170 (84) 169 (83) ... Anticoagulation for qualifying VTE 162 (80) 158 (78) ... Currently receiving cancer treatment§ 142 (70) 140 (69) ... Colorectal 47 (23) 55 (27) ... Esophageal/gastroesophageal 19 (9) 11 (5)"
      },
      {
        "id": "B5",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Results section, Patient Population (PDF p.4)",
        "quote": "The baseline characteristics were reasonably comparable between treatment arms (Table 1). The qualifying event was a symptomatic DVTor PE in 193 patients (48%) and an incidental PE in 213 patients (52%). Fifty-eight percent of patients presented with metastatic disease (Table 1). Colorectal cancer was the primary in approximately 25% of patients (Table 1), and 282 patients (69%) were receiving anticancer treatment at the time of their VTE, a majority of whom (83%) were receiving chemotherapy (n = 233; Table 1)."
      },
      {
        "id": "B6",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Results section, Patient Population (PDF p.4)",
        "quote": "Of the 406 patients randomly assigned, 11 were subsequently found to be ineligible as a result of lower-extremity distal DVT (n = 5), jugular vein DVT (n = 2), unconﬁrmed PE (n = 1), previous DVT (n = 1), incidental DVT (n = 1), or started trial treatment late because of pharmacy issues (n = 1). These 11 patients who were allocated dalteparin (n = 7) or rivaroxaban (n = 4) were included in the analysis on the basis of an intention to treat. A total of 216 patients (54%) completed 6 months of trial treatment. The main reason for not completing the study treatment in both arms was death (Fig 1)."
      },
      {
        "id": "B7",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Results section, Patient Population (PDF p.4)",
        "quote": "The median duration of treatment was 5.8 months (interquartile range, 3.0-6.0 months) for dalteparin and 5.9 months (interquartile range, 2.5-6.0 months) for rivaroxaban. A total of 99 patients (24%) reported missing doses, 44 (22%) of whom were receiving dalteparin and 55 (27%) of whom were receiving rivaroxaban. The main reasons were requiring surgery or a procedure or patient decision."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Results section, Recurrent VTE (PDF p.5)",
        "quote": "Twenty-six patients treated with dalteparin (n = 18) or rivaroxaban (n = 8) experienced a recurrent VTE within the ﬁrst 6 months after random assignment, including two patients with symptomatic PE and six with incidental PE receiving dalteparin, ... compared with two symptomatic and one incidental PE in those receiving rivaroxaban. There was one fatal PE in each arm (Table 2). The cumulative VTE recurrence rate at 6 months was 11% (95% CI, 7% to 16%) for patients receiving dalteparin and 4% (95% CI, 2% to 9%) for patients receiving rivaroxaban (HR, 0.43; 95% CI, 0.19 to 0.99; Fig 2). A competing risk analysis showed similar results (Appendix Fig A1, online only)."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Table 2, Recurrent VTE (PDF p.5)",
        "quote": "VTE recurrence 18 8 ... Lower extremity 7 (39) 3 (38)† ... PE 9 (50) 4 (50) ... Other 2 (11) 2 (25) ... Symptomatic 2 (11) 2 (25) Incidental 6 (33) 1 (13) ... Fatal PE 1 (6) 1 (13) ... Percentages are out of the total with VTE recurrence. †One patient had deep vein thrombosis and PE."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Figure A1, Competing risk analysis (PDF p.12)",
        "quote": "The 6-month cumulative incidence for venous thromboembolism (VTE) recurrence, allowing for the competing risk of death, was 9% (95% CI, 6% to 14%) for dalteparin and 4% (95% CI, 2% to 7%) for rivaroxaban."
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Results section, Bleeding (PDF p.5)",
        "quote": "Six patients receiving dalteparin had major bleeds, compared with 11 patients in the rivaroxaban arm (Table 3). The cumulative major bleed rate at 6 months was 4% (95% CI, 2% to 8%) for dalteparin and 6% (95% CI, 3% to 11%) for rivaroxaban (HR, 1.83; 95% CI, 0.68 to 4.96; Fig 3). Most major bleeding events were GI, and there were no CNS bleeds (Table 3). Patients with esophageal or gastroesophageal cancer tended to experience more major bleeds with rivaroxaban than with dalteparin—four (36%) of 11 versus one (11%) of 19 (Appendix Table A3, online only)."
      },
      {
        "id": "E5",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Results section, Bleeding (PDF p.5)",
        "quote": "An additional seven patients receiving dalteparin had CRNMB compared with 25 patients in the rivaroxaban arm (Table 3). The cumulative rate of CRNMB at 6 months was 4% (95% CI, 2% to 9%) for dalteparin and 13% (95% CI, 9% to 19%) for rivaroxaban (HR, 3.76; 95% CI, 1.63 to 8.69). Most CRNMBs were GI or urologic (Table 3)."
      },
      {
        "id": "E6",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Table 3, Bleeding Events (PDF p.6)",
        "quote": "Major bleeding 6 11 ... Clinically overt and contributes to death 1 1 ... CRNMB 7 25 ... Patients could have more than one reason or site of bleed; one patient receiving rivaroxaban had two CRNMBs."
      },
      {
        "id": "E7",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Results section, Survival (PDF p.5)",
        "quote": "A total of 104 patients died within 6 months (dalteparin, n = 56; rivaroxaban, n = 48). Overall survival at 6 months was 70% (95% CI, 63% to 76%) with dalteparin and 75% (95% CI, 69% to 81%) with rivaroxaban (Appendix Fig A2, online only)."
      },
      {
        "id": "E8",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Patients and Methods section, Outcomes (PDF p.2)",
        "quote": "The primary outcome of the trial was VTE recurrence. ... In addition, other sites of venous thrombosis (eg, subclavian vein, hepatic vein, and inferior vena cava) were counted as primary outcome events. Although the study protocol did not specify central adjudication of suspected VTE events, reported VTE events were subsequently adjudicated by a central committee unaware of treatment allocation after the study was completed. Secondary outcomes were major bleeding and clinically relevant nonmajor bleeding (CRNMB9; Appendix Table A2, online only).14 Bleeding events were adjudicated by an independent committee of experienced clinicians unaware of treatment allocation."
      },
      {
        "id": "E9",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Discussion section (PDF p.6)",
        "quote": "In an exploratory analysis, when only DVT and PE were considered, the rates of recurrent VTE at 6 months were consistent with those in other trials."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Results section, Recurrent VTE (PDF p.5)",
        "quote": "Site of primary tumor (stomach or pancreas v other; HR, 5.55; 95% CI, 1.97 to 15.66; lung, lymphoma, gynecologic, or bladder v other; HR, 2.69; 95% CI, 1.11-6.53) and VTE type (symptomatic VTE v incidental PE; HR, 2.78; 95% CI, 1.20 to 6.41) predicted for VTE recurrence."
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Results section, Safety Analysis (PDF p.4)",
        "quote": "The DSMC reviewed the results of the safety analysis of the ﬁrst 220 patients. The data did not cross the safety boundary of 10% excess in major bleeding or CRNMB. The DSMC also noted a nonsigniﬁcant difference in major bleeding between arms in the 19 patients with cancer of the esophagus or gastroesophageal junction. These cancers were subsequently excluded from enrollment as a precautionary measure."
      },
      {
        "id": "S3",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Table A3, Bleeding Events by Primary Tumor Type (PDF p.10)",
        "quote": "Esophageal/gastroesophageal 19 (9) 1 (5) 0 11 (5) 4 (36) 0 ... Colorectal 47 (23) 4 (9) 1 (2) 55 (27) 4 (7) 6 (11)"
      },
      {
        "id": "S4",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Discussion section (PDF p.5)",
        "quote": "There was a signal that cancer of the esophagus and gastroesophagus was associated with rivaroxaban-associated major bleeding. CNS bleeding is a concern in patients with cancer receiving anticoagulant therapy, and there were no such bleeds in the trial."
      },
      {
        "id": "S5",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Discussion section (PDF p.5)",
        "quote": "Most of the cases of recurrent PE in the dalteparin arm were incidental, related to computed tomography imaging for tumor status. This did not seem to be the case for the rivaroxaban arm. It is conceivable that the increased detection of incidental PE was a chance occurrence. ... It is unlikely that this reduction in recurrent VTE risk in favor of rivaroxaban was by chance, because the 95% CI of the HR did not include 1.0."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Patients and Methods section, Design and Random Assignment (PDF p.2)",
        "quote": "Anticoagulation Therapy in Selected Cancer Patients at Risk of Recurrence of Venous Thromboembolism (SELECT-D) was a randomized, open-label, multicenter pilot trial. ... Patients were randomly assigned centrally by telephoning Warwick Clinical Trials Unit. Consenting patients were randomly assigned at a one-to-one ratio using a computer-based minimization algorithm with ... stratiﬁcation by stage of disease (early or locally advanced disease v metastatic disease for solid tumors v hematologic malignancy), baseline platelet count (# 350,000 v . 350,000/mL), type of VTE (symptomatic VTE v incidental PE), and risk of clotting by tumor type (high v low risk). Trial staff, participants, and investigators were not blinded to treatment allocation."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Patients and Methods section, Patient Population (PDF p.2)",
        "quote": "The inclusion criteria were patients with active cancer (solid and hematologic malignancies) presenting with a primary objectively conﬁrmed VTE, either symptomatic lower-extremity proximal DVT, symptomatic PE, or incidental PE. Active cancer was deﬁned as a diagnosis of cancer (other than basal-cell or squamous-cell skin carcinoma) in the previous 6 months, any treatment for cancer within the previous 6 months, recurrent or metastatic cancer, or cancer not in complete remission (hematologic malignancy). In addition, patients had to be age $ 18 years of age; weigh $ 40 kg; have an Eastern Cooperative Oncology Group performance status of # 2; and have adequate hematologic, hepatic, and renal function."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Patients and Methods section, Statistics (PDF p.2)",
        "quote": "We conducted a pilot trial to obtain estimates of recurrent VTE rates to gauge the feasibility of recruiting to a phase III trial and assess the assumptions for the second random assignment. A target sample size of 530 patients would provide estimates of VTE recurrence rates at 6 months to within an 8% width of the 95% CI, assuming a VTE recurrence rate at 6 months of 10%."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Results section (PDF p.3)",
        "quote": "On September 1, 2016, based on a recommendation from the data and safety monitoring committee (DSMC), the second random assignment was closed, with only 92 patients recruited, because it was considered futile to continue. At the same time, the sample size for the trial was reduced to a total of 400 patients (200 patients in each arm), because recruitment was slower than anticipated. This would still allow estimates of the primary outcome to be within a 95% CI of 9%, instead of 8% as originally planned. A safety analysis was planned for the ﬁrst 220 patients (110 in each arm)."
      },
      {
        "id": "C5",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Patients and Methods section, Follow-Up, and Random Assignment and Study Interventions (PDF p.2)",
        "quote": "All patients were assessed at 3-month intervals until month 12 and then at 6-month intervals until month 24. ... After approximately 5 months of receiving study medication, patients with an index DVT underwent CUS of the lower limbs. If the CUS showed residual DVT or patients had presented with a PE, they were eligible to be randomly assigned to 6 months of rivaroxaban or placebo."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Patients and Methods section, Random Assignment and Study Interventions (PDF p.2)",
        "quote": "For patients assigned to dalteparin, 200 IU/kg was administered subcutaneously once daily for the ﬁrst 30 days of treatment, and then 150 IU/kg was administered subcutaneously once daily for an additional 5 months. The LMWH was supplied by the National Health Service. The total daily dose was not to exceed 18,000 IU. The dose was also adjusted or discontinued for low platelet count and signiﬁcant renal failure until recovery."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Patients and Methods section, Random Assignment and Study Interventions (PDF p.2)",
        "quote": "For patients assigned to rivaroxaban, 15-mg tablets were administered orally with food twice daily for the ﬁrst 3 weeks, followed by 20-mg tablets once daily for a total of 6 months. If platelet counts were , 50,000/mm3, rivaroxaban was to be discontinued until the platelet count recovered to . 50,000/mm3. A dose reduction or discontinuation was speciﬁed for different levels of renal impairment."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "XARELTO label (DailyMed setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Section 1.2 and 1.3 (Treatment of Deep Vein Thrombosis; Treatment of Pulmonary Embolism)",
        "quote": "1.2 Treatment of Deep Vein Thrombosis XARELTO is indicated for the treatment of deep vein thrombosis (DVT). 1.3 Treatment of Pulmonary Embolism XARELTO is indicated for the treatment of pulmonary embolism (PE)."
      },
      {
        "id": "L2",
        "doc": "label",
        "locus": "XARELTO label (DailyMed setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Section 2, Dosage and Administration (highlights)",
        "quote": "Treatment of DVT and/or PE : 15 mg orally twice daily with food for the first 21 days followed by 20 mg orally once daily with food for the remaining treatment"
      },
      {
        "id": "L3",
        "doc": "label",
        "locus": "FRAGMIN label (DailyMed setid 23527b8b-9b28-4e6d-9751-33b143975ac7, v29, effective 2026-12-08), Section 1.3 (Extended Treatment of Symptomatic Venous Thromboembolism (VTE) in Adult Patients with Cancer)",
        "quote": "FRAGMIN is indicated for the extended treatment of symptomatic venous thromboembolism (VTE) (proximal DVT and/or PE), to reduce the recurrence of VTE in adult patients with cancer. In these patients, the FRAGMIN therapy begins with the initial VTE treatment and continues for six months"
      },
      {
        "id": "L4",
        "doc": "label",
        "locus": "FRAGMIN label (DailyMed setid 23527b8b-9b28-4e6d-9751-33b143975ac7, v29, effective 2026-12-08), Section 2.3 (Extended Treatment of Symptomatic Venous Thromboembolism (VTE) in Adult Patients with Cancer)",
        "quote": "for the first 30 days of treatment administer FRAGMIN 200 units/kg total body weight subcutaneously once daily. The total daily dose should not exceed 18,000 units. ... Administer FRAGMIN at a dose of approximately 150 units/kg, subcutaneously once daily during Months 2 through 6. The total daily dose should not exceed 18,000 units. ... Safety and efficacy beyond six months have not been evaluated in patients with cancer and acute symptomatic VTE"
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Support (PDF p.7)",
        "quote": "Supported by an unrestricted educational grant from Bayer AG, which also provided rivaroxaban and placebo tablets."
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Discussion section (PDF p.6)",
        "quote": "Our trial is not without limitations. Recruitment was slower than anticipated. Our postulates for the number of patients who would be available to participate in the second random assignment were overly optimistic, there was a high mortality rate, and clinicians were choosing not to randomly assign to rivaroxaban versus placebo for many patients. Reducing the sample size required for the ﬁrst random assignment did not substantially lower the precision of the estimates of the observed outcome rates. The results of our trial reﬂect only 6 months of treatment and are not generalizable to longer treatment."
      },
      {
        "id": "LM2",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Discussion section (PDF p.6)",
        "quote": "Although we were unable to answer the question of treatment duration beyond 6 months, we were successful in meeting our primary aim, which was to obtain robust estimates of VTE and bleeding rates for the treatment arms."
      },
      {
        "id": "LM3",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Discussion section (PDF p.5)",
        "quote": "There was a three-fold relative increase in CRNMB with rivaroxaban compared with dalteparin. Such bleeds were not trivial, because they had to satisfy at least one of the following criteria: requiring medical intervention, unscheduled contact with a physician, interruption or discontinuation of study drug, or discomfort or impairment of activities of daily life."
      },
      {
        "id": "LM4",
        "doc": "main",
        "locus": "Main (publisher's PDF, Oxford ORA repository; J Clin Oncol 2018;36(20):2017-2023), Discussion section (PDF p.7)",
        "quote": "It should be used with particular caution in patients with esophageal cancer."
      }
    ]
  },
  "artesia": {
    "detail": {
      "baseline": [
        {
          "label": "Randomized and setting",
          "value": "4012 patients at 247 sites in 16 European and North American countries, randomized May 7, 2015 to July 30, 2021: 2015 to apixaban and 1997 to aspirin. The intention-to-treat population was all patients who had undergone randomization.",
          "src": [
            "B1",
            "B2",
            "B3"
          ]
        },
        {
          "label": "Age and sex",
          "value": "Mean age 76.8 years (SD 7.6): 76.9 vs 76.7 years (apixaban vs aspirin). Women 1447 (36.1%): 35.7% vs 36.5%.",
          "src": [
            "B4",
            "B5"
          ]
        },
        {
          "label": "Stroke risk",
          "value": "Mean CHA2DS2-VASc score 3.9 (SD 1.1) in each group; score of 4 or higher in 60.7%. History of stroke, systemic embolism or TIA in 9.0%; hypertension 81.5%; diabetes 29.1%; heart failure 28.3%; coronary artery disease 37.0%.",
          "src": [
            "B4",
            "B5"
          ]
        },
        {
          "label": "Detecting device",
          "value": "Pacemaker 69.4%, ICD 13.8%, CRT-ICD or CRT pacemaker 11.6%, insertable cardiac monitor 5.2%.",
          "src": [
            "B5"
          ]
        },
        {
          "label": "Subclinical AF burden before randomization",
          "value": "Median duration of the longest episode in the 6 months before enrollment 1.47 hours (interquartile range, 0.20 to 4.95). Longest episode 6 minutes to under 1 hour in 25.8%, 1 to under 6 hours in 35.5%, 6 to under 12 hours in 13.8%, 12 to 24 hours in 7.1%; 15.8% had no episode in that window.",
          "src": [
            "B6",
            "B7"
          ]
        },
        {
          "label": "Kidney function, weight, prior antiplatelet use",
          "value": "Mean creatinine clearance 71.4 ml/min; mean weight 82.7 kg. Baseline antiplatelet use: aspirin 57.4%, other single antiplatelet agent 3.9%, dual antiplatelet therapy 3.4%. Among randomized patients, 9.4% had indications for the lower dose of apixaban.",
          "src": [
            "B5",
            "B6"
          ]
        },
        {
          "label": "Follow-up",
          "value": "Mean follow-up 3.5 years (SD 1.8) for the intention-to-treat analysis and 2.5 years (SD 1.8) for the on-treatment analysis. 61 apixaban and 57 aspirin patients were withdrawn or lost to follow-up without a final visit.",
          "src": [
            "B8",
            "B4"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "Intention-to-treat population (follow-up censored when subclinical AF longer than 24 hours or clinical AF developed)",
          "arms": [
            "Apixaban (N = 2015)",
            "Aspirin (N = 1997)"
          ],
          "unit": "patients with event, %/patient-yr",
          "comparisons": [
            "Hazard ratio (95% CI)"
          ],
          "rows": [
            {
              "label": "Primary efficacy outcome: stroke or systemic embolism",
              "values": [
                "55; 0.78",
                "86; 1.24"
              ],
              "effects": [
                "0.63 (0.45-0.88); P = 0.007"
              ],
              "src": [
                "E1",
                "E2"
              ]
            },
            {
              "label": "Stroke",
              "values": [
                "55; 0.78",
                "84; 1.21"
              ],
              "effects": [
                "0.64 (0.46-0.90)"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Ischemic or unknown type stroke (includes TIA with positive imaging)",
              "values": [
                "45; 0.64",
                "71; 1.02"
              ],
              "effects": [
                "0.62 (0.43-0.91)"
              ],
              "src": [
                "E2",
                "E3"
              ]
            },
            {
              "label": "Hemorrhagic stroke",
              "values": [
                "10; 0.14",
                "13; 0.18"
              ],
              "effects": [
                "0.76 (0.33-1.73)"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Disabling or fatal stroke (modified Rankin scale 3-6)",
              "values": [
                "19; 0.27",
                "37; 0.53"
              ],
              "effects": [
                "0.51 (0.29-0.88)"
              ],
              "src": [
                "E2",
                "E4"
              ]
            },
            {
              "label": "Systemic embolism",
              "values": [
                "0",
                "2; 0.03"
              ],
              "effects": [
                "NA"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Stroke, TIA, or systemic embolism",
              "values": [
                "82; 1.17",
                "107; 1.56"
              ],
              "effects": [
                "0.75 (0.56-1.00)"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Stroke, systemic embolism, or death from cardiovascular causes",
              "values": [
                "148; 2.10",
                "171; 2.47"
              ],
              "effects": [
                "0.85 (0.68-1.06)"
              ],
              "src": [
                "E2",
                "E5"
              ]
            },
            {
              "label": "Death",
              "values": [
                "362; 5.06",
                "341; 4.82"
              ],
              "effects": [
                "1.04 (0.90-1.21)"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Major bleeding (ISTH), intention-to-treat",
              "values": [
                "106; 1.53",
                "78; 1.12"
              ],
              "effects": [
                "1.36 (1.01-1.82); P = 0.04"
              ],
              "src": [
                "E2",
                "E6"
              ]
            },
            {
              "label": "Fatal bleeding, intention-to-treat",
              "values": [
                "10; 0.14",
                "14; 0.20"
              ],
              "effects": [
                "0.70 (0.31-1.57)"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Gastrointestinal bleeding, intention-to-treat",
              "values": [
                "55; 0.78",
                "31; 0.44"
              ],
              "effects": [
                "1.76 (1.13-2.74)"
              ],
              "src": [
                "E2"
              ]
            }
          ],
          "note": "Superiority framing: the trial was powered to detect a relative reduction of 35%, with no noninferiority margin. Follow-up was censored once subclinical AF lasting more than 24 hours or clinical AF developed. Table 2 prints 19 and 37 for disabling or fatal stroke, while the Results text says 18 of 55 strokes (33%) with apixaban and 36 of 84 strokes (43%) with aspirin; the Discussion says 37 of the 82 aspirin-group strokes with available Rankin data (45%) resulted in permanent disability or death. The text also says deaths were similar in number between the groups, while the Results, Trial Patients section counts 457 (22.7%) vs 438 (21.9%) deaths during follow-up; Table 2 counts deaths up to censoring. Confidence intervals for outcomes other than the primary ones are shown as printed in Table 2.",
          "noteSrc": [
            "E1",
            "E2",
            "E4",
            "E7",
            "E8",
            "C4",
            "B8"
          ]
        },
        {
          "title": "On-treatment population (received at least one dose; follow-up censored 5 days after permanent discontinuation for any reason)",
          "arms": [
            "Apixaban (N = 1989)",
            "Aspirin (N = 1972)"
          ],
          "unit": "patients with event, %/patient-yr",
          "comparisons": [
            "Hazard ratio (95% CI)"
          ],
          "rows": [
            {
              "label": "Primary safety outcome: major bleeding (ISTH)",
              "values": [
                "86; 1.71",
                "47; 0.94"
              ],
              "effects": [
                "1.80 (1.26-2.57); P = 0.001"
              ],
              "src": [
                "E9",
                "E10",
                "B3"
              ]
            },
            {
              "label": "Fatal bleeding",
              "values": [
                "5; 0.10",
                "8; 0.16"
              ],
              "effects": [
                "0.63 (0.20-1.91)"
              ],
              "src": [
                "E9",
                "E11"
              ]
            },
            {
              "label": "Symptomatic intracranial hemorrhage",
              "values": [
                "12; 0.24",
                "15; 0.30"
              ],
              "effects": [
                "0.77 (0.36-1.64)"
              ],
              "src": [
                "E9",
                "E11"
              ]
            },
            {
              "label": "Gastrointestinal bleeding",
              "values": [
                "45; 0.89",
                "20; 0.40"
              ],
              "effects": [
                "2.23 (1.32-3.78)"
              ],
              "src": [
                "E9"
              ]
            },
            {
              "label": "Transfusion performed",
              "values": [
                "26; 0.51",
                "18; 0.36"
              ],
              "effects": [
                "1.43 (0.78-2.61)"
              ],
              "src": [
                "E9"
              ]
            },
            {
              "label": "Stroke or systemic embolism (sensitivity analysis)",
              "values": [
                "36; 0.71",
                "65; 1.29"
              ],
              "effects": [
                "0.55 (0.37-0.83); P = 0.004"
              ],
              "src": [
                "E9",
                "E11",
                "B3"
              ]
            },
            {
              "label": "Disabling or fatal stroke (modified Rankin scale 3-6)",
              "values": [
                "11; 0.22",
                "29; 0.58"
              ],
              "effects": [
                "0.37 (0.19-0.75)"
              ],
              "src": [
                "E9"
              ]
            },
            {
              "label": "Death",
              "values": [
                "139; 2.73",
                "122; 2.42"
              ],
              "effects": [
                "1.11 (0.87-1.42)"
              ],
              "src": [
                "E9"
              ]
            }
          ],
          "note": "The primary analysis of major bleeding used the on-treatment population; on-treatment stroke or systemic embolism was a sensitivity analysis. Of 93 major bleeding events with apixaban and 49 with aspirin (Table 4), 17 (18%) and 13 had a presentation with hemodynamic instability or neurologic symptoms, and 9 (10%) and 4 of patients with bleeding needed immediate measures to avoid death or died from bleeding. Nearly 90% of major bleeding events with apixaban were managed with nonprocedural measures only. One apixaban patient had both an ischemic and a hemorrhagic stroke and was counted once for stroke overall.",
          "noteSrc": [
            "E10",
            "E12",
            "E13",
            "E14",
            "E9"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Prespecified subgroups",
          "value": "No significant subgroup interactions were seen for any of the prespecified subgroups of interest. The subgroup results are not shown in the main text available here.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Sensitivity analysis without censoring",
          "value": "An intention-to-treat analysis that did not censor data after subclinical AF lasting longer than 24 hours or clinical AF developed showed results similar to those of the primary analysis (supplementary table, not available here).",
          "src": [
            "S2",
            "E7"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Apixaban 5 mg twice daily, reduced to 2.5 mg twice daily as indicated by product labeling, or aspirin 81 mg daily, double-blind and double-dummy. If subclinical AF lasting more than 24 hours or clinical AF developed, the trial drug was stopped, follow-up continued, and open-label anticoagulation was started.",
          "src": [
            "D1",
            "B3"
          ]
        },
        {
          "label": "U.S. label (ELIQUIS, v39, effective 2026-08-17)",
          "text": "The label indication for reducing stroke and systemic embolism covers adult patients with nonvalvular atrial fibrillation; it does not name subclinical or device-detected atrial fibrillation. For that indication the label lists 5 mg twice daily for most patients, and 2.5 mg twice daily in patients with at least two of: age 80 years or older, body weight 60 kg or less, serum creatinine 1.5 mg/dL or higher.",
          "src": [
            "L1",
            "L2"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Design and blinding",
          "value": "Randomized, double-blind, double-dummy trial of apixaban versus aspirin. Stroke, systemic embolism and major bleeding events were adjudicated by experts unaware of trial-group assignment.",
          "src": [
            "B3",
            "C1"
          ]
        },
        {
          "label": "Eligibility",
          "value": "Subclinical AF detected by an implanted pacemaker, defibrillator or cardiac monitor, with at least one episode of 6 minutes or longer but none longer than 24 hours, and a CHA2DS2-VASc score of 3 or higher (amendments allowed patients 75 or older or with prior stroke without other risk factors). Excluded: history of clinical AF, ongoing indication for oral anticoagulation, uncorrected major bleeding in the previous 6 months, creatinine clearance below 25 ml/min. Seven patients younger than 55 were enrolled under earlier protocol versions.",
          "src": [
            "C2",
            "C3"
          ]
        },
        {
          "label": "Analysis populations",
          "value": "Primary efficacy outcome in the intention-to-treat population with censoring at subclinical AF longer than 24 hours or clinical AF; primary safety outcome (major bleeding) in the on-treatment population. Cox model stratified by presence or absence of two or more criteria for the lower apixaban dose.",
          "src": [
            "B3",
            "C5"
          ]
        },
        {
          "label": "Sample size and completion",
          "value": "Enrollment of 4000 patients was planned for 80% power, assuming 248 primary-outcome events. Because of slow enrollment and a lower-than-expected event rate this goal was not achieved; when trial medication could no longer be resupplied, final follow-up visits were completed between May and August 2023, without knowledge of treatment effects. Interim analyses after one third and two thirds of planned events led to advice to continue.",
          "src": [
            "C4"
          ]
        },
        {
          "label": "Trial-drug discontinuation",
          "value": "51 patients (26 vs 25) did not receive a trial dose. Trial drug was permanently discontinued for subclinical AF longer than 24 hours or clinical AF in 490 (24.3%) vs 476 (23.8%), median 18.3 months (interquartile range, 8.5 to 34.0) from randomization, and for other reasons in 687 (34.1%) vs 697 (34.9%).",
          "src": [
            "B8"
          ]
        }
      ],
      "funding": {
        "text": "Supported by the Canadian Institutes of Health Research (grant 201610PTJ-378238), the Bristol-Myers Squibb-Pfizer Alliance, the Heart and Stroke Foundation of Canada, the Canadian Stroke Prevention Intervention Network, Hamilton Health Sciences, the Accelerating Clinical Trials Network, the Population Health Research Institute and Medtronic. The Alliance provided the trial drugs and matching placebos and funding, but had no role in data analysis or interpretation. ClinicalTrials.gov NCT01938248.",
        "src": [
          "F1",
          "F2",
          "F3"
        ]
      },
      "limitations": [
        {
          "text": "The authors state that the results apply directly only to patients already at increased risk for stroke in whom subclinical atrial fibrillation is detected by an implanted device.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "The planned number of primary-outcome events was not reached because of slow enrollment and a lower-than-expected event rate, and the trial ended when medication could no longer be resupplied.",
          "src": [
            "C4"
          ]
        },
        {
          "text": "Trial-drug discontinuation was high: permanent discontinuation for subclinical AF longer than 24 hours or clinical AF occurred in about a quarter of each group, and for other reasons in about a third.",
          "src": [
            "B8",
            "E7"
          ]
        },
        {
          "text": "The modified Rankin assessment of stroke severity was done at the next scheduled follow-up visit after a stroke, at a median of 92 days with apixaban and 45.5 days with aspirin.",
          "src": [
            "C5",
            "E4"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "B1",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Methods section, Trial Oversight and Conduct (PDF p.2)",
        "quote": "We conducted the trial at 247 clinical sites in 16 European and North American countries."
      },
      {
        "id": "B2",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Results section, Trial Patients (PDF p.5)",
        "quote": "Between May 7, 2015, and July 30, 2021, a total ... of 4012 patients underwent randomization, 2015 ... to the apixaban group and 1997 to the aspirin"
      },
      {
        "id": "B3",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Abstract, Methods (PDF p.1)",
        "quote": "Patients were randomly assigned in a double-blind, doubledummy design to receive apixaban at a dose of 5 mg twice daily (2.5 mg twice daily when indicated) or aspirin at a dose of 81 mg daily. ... The primary efficacy outcome, stroke or systemic embolism, was assessed in the intention-to-treat population (all the patients who had undergone randomization); the primary safety outcome, major bleeding, was assessed in the on-treatment population (all the patients who had undergone randomization and received at least one dose of the assigned trial drug, with follow-up censored 5 days after permanent discontinuation of trial medication for any reason)."
      },
      {
        "id": "B4",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Abstract, Results (PDF p.1)",
        "quote": "We included 4012 patients with a mean (±SD) age of 76.8±7.6 years and a mean CHA2DS2-VASc score of 3.9±1.1 ... 36.1% of the patients were women. After a mean follow-up of 3.5±1.8 years"
      },
      {
        "id": "B5",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Table 1, Characteristics of the Patients at Baseline (PDF p.4)",
        "quote": "Age — yr 76.9±7.6 76.7±7.7 76.8±7.6 ... Female sex — no. (%) 719 (35.7) 728 (36.5) 1447 (36.1) ... 3.9±1.1 3.9±1.1 3.9±1.1 ... Score ≥4 — no. (%) 1220 (60.5) 1214 (60.8) 2434 (60.7) ... History of hypertension — no. (%) 1643 (81.5) 1626 (81.4) 3269 (81.5) ... History of coronary artery disease — no. (%) 731 (36.3) 754 (37.8) 1485 (37.0) ... Diabetes mellitus — no. (%) 583 (28.9) 584 (29.2) 1167 (29.1) ... History of heart failure — no. (%) 550 (27.3) 587 (29.4) 1137 (28.3) ... History of stroke, systemic embolism, or TIA — no. (%) 180 (8.9) 181 (9.1) 361 (9.0) ... Aspirin 1165 (57.8) 1137 (56.9) 2302 (57.4) ... Other single antiplatelet agent 77 (3.8) 81 (4.1) 158 (3.9) ... Dual antiplatelet therapy 67 (3.3) 70 (3.5) 137 (3.4) ... Creatinine clearance — ml/min 70.8±26.7 72.1±30.6 71.4±28.7 ... Weight — kg 82.5±18.3 82.9±18.1 82.7±18.2 ... Pacemaker 1414 (70.2) 1370 (68.6) 2784 (69.4) ... ICD 270 (13.4) 284 (14.2) 554 (13.8) ... CRT-ICD or CRT pacemaker 228 (11.3) 237 (11.9) 465 (11.6) ... ICM 103 (5.1) 106 (5.3) 209 (5.2)"
      },
      {
        "id": "B6",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Results section, Trial Patients (PDF p.5)",
        "quote": "The mean CHA2DS2-VASc score was 3.9±1.1, ... median duration of the longest episode ... of subclinical atrial fibrillation in the 6 months ... trial enrollment was 1.47 hours (inter- ... ile range, 0.20 to 4.95). Open-label aspirin ... as used by 57.4% of the patients before ran- ... zation, and other single antiplatelet agents ... e used by 3.9%. Among the patients who had ... one randomization, 9.4% had indications ... he lower dose of apixaban."
      },
      {
        "id": "B7",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Table 1 (Continued), Longest episode of SCAF in past 6 mo (PDF p.5)",
        "quote": "No episodes 317/2012 (15.8) 315/1995 (15.8) 632/4007 (15.8) ... 6 Min to <1 hr 535/2012 (26.6) 497/1995 (24.9) 1032/4007 (25.8) ... 1 to <6 Hr 681/2012 (33.8) 743/1995 (37.2) 1424/4007 (35.5) ... 6 to <12 Hr 287/2012 (14.3) 264/1995 (13.2) 551/4007 (13.8) ... 12 to 24 Hr 150/2012 (7.5) 133/1995 (6.7) 283/4007 (7.1)"
      },
      {
        "id": "B8",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Results section, Trial Patients (PDF p.5)",
        "quote": "A total of 51 patients ... (26 in the apixaban group and 25 in the aspirin ... group) did not receive at least one dose of a trial ... medication. Apixaban or aspirin was permanently ... discontinued during follow-up owing to the de- ... velopment of subclinical atrial fibrillation last- ... ing more than 24 hours or clinical atrial fibril- ... lation in 490 patients (24.3%) in the apixaban ... group and 476 patients (23.8%) in the aspirin ... group. The median time from randomization to ... discontinuation of a trial medication owing to ... the development of subclinical atrial fibrillation ... lasting more than 24 hours or clinical atrial fi- ... brillation was 18.3 months (interquartile range, ... 8.5 to 34.0). Trial medication was discontinued ... for other reasons in 687 patients (34.1%) in the ... apixaban group and 697 patients (34.9%) in the ... aspirin group. ... During follow-up, death occurred in 457 pa- ... tients (22.7%) in the apixaban group and in 438 ... patients (21.9%) in the aspirin group. ... 61 patients in the apixaban group and 57 patients ... in the aspirin group were withdrawn or were lost ... to follow-up without a final visit. ... tion of follow-up was 3.5±1.8 years for the inten- ... tion-to-treat analysis and 2.5±1.8 years for the"
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Results section, Intention-to-Treat Analysis (PDF p.6)",
        "quote": "patients assigned to receive aspirin (1.24% per patient-year) (hazard ratio, 0.63; 95% confidence interval [CI], 0.45 to 0.88; P = 0.007)."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Table 2, Clinical Outcomes (Intention-to-Treat Population) (PDF p.7)",
        "quote": "Stroke or systemic embolism 55 0.78 86 1.24 0.63 (0.45–0.88) 0.007 ... Stroke 55 0.78 84 1.21 0.64 (0.46–0.90) ... Ischemic or unknown type† 45 0.64 71 1.02 0.62 (0.43–0.91) ... Hemorrhagic 10 0.14 13 0.18 0.76 (0.33–1.73) ... 3–6 19 0.27 37 0.53 0.51 (0.29–0.88) ... Systemic embolism 0 2 0.03 NA ... Stroke, TIA, or systemic embolism§ 82 1.17 107 1.56 0.75 (0.56–1.00) ... Stroke, systemic embolism, or death from 148 2.10 171 2.47 0.85 (0.68–1.06) ... Death 362 5.06 341 4.82 1.04 (0.90–1.21) ... Major bleeding¶ 106 1.53 78 1.12 1.36 (1.01–1.82) 0.04 ... Fatal bleeding 10 0.14 14 0.20 0.70 (0.31–1.57) ... Gastrointestinal bleeding 55 0.78 31 0.44 1.76 (1.13–2.74) ... Shown are data for the intention-to-treat population (all the patients who had undergone randomization), with censoring for the develop‑ ... ment of subclinical atrial fibrillation lasting more than 24 hours or clinical atrial fibrillation. ... Data include TIA with positive imaging."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Table 2, footnote (PDF p.7)",
        "quote": "Data include TIA with positive imaging."
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Results section, Intention-to-Treat Analysis (PDF p.6)",
        "quote": "The median time to assessment on the modified Rankin scale was 92 days (interquartile range, 17 to 184) for apixaban and 45.5 days (interquartile range, 12 to 139) for aspirin. Stroke severity was assessed as being disabling or fatal (score on the modified Rankin scale, 3 to 6) in 18 of 55 strokes (33%) in the apixaban group and in 36 of 84 strokes (43%) in the aspirin group. The risk of disabling or fatal stroke was lower by 49% with apixaban than with aspirin (hazard ratio, 0.51; 95% CI, 0.29 to 0.88). Deaths were similar in number between the two groups."
      },
      {
        "id": "E5",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Results section, Intention-to-Treat Analysis (PDF p.6)",
        "quote": "The risk of the composite of stroke, systemic embolism, or death from cardiovascular causes was similar for patients assigned to receive apixaban and those assigned to receive aspirin."
      },
      {
        "id": "E6",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Results section, Intention-to-Treat Analysis (PDF p.6)",
        "quote": "Major bleeding in the intention-to-treat population occurred more often with apixaban than with aspirin (Table 2)."
      },
      {
        "id": "E7",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Discussion section (PDF p.6)",
        "quote": "These findings are supported by the intention-to-treat analysis, in which data were not censored after the development of subclinical atrial fibrillation lasting more than 24 hours or clinical atrial fibrillation, and by the on-treatment analysis. The data make a strong case that apixaban prevents stroke in this population, given the high rate of trial-drug discontinuation in this trial."
      },
      {
        "id": "E8",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Discussion section (PDF p.7)",
        "quote": "However, this finding should not lead to complacency, because 37 of the 82 strokes (45%) with available data for scores on the modified Rankin scale in the aspirin group resulted in permanent disability or death."
      },
      {
        "id": "E9",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Table 3, Clinical Outcomes (On-Treatment Population) (PDF p.8)",
        "quote": "Stroke or systemic embolism 36 0.71 65 1.29 0.55 (0.37–0.83) 0.004 ... 3–6 11 0.22 29 0.58 0.37 (0.19–0.75) ... Death 139 2.73 122 2.42 1.11 (0.87–1.42) ... Major bleeding§ 86 1.71 47 0.94 1.80 (1.26–2.57) 0.001 ... Fatal bleeding 5 0.10 8 0.16 0.63 (0.20–1.91) ... Symptomatic intracranial hemorrhage 12 0.24 15 0.30 0.77 (0.36–1.64) ... Gastrointestinal bleeding 45 0.89 20 0.40 2.23 (1.32–3.78) ... Transfusion performed 26 0.51 18 0.36 1.43 (0.78–2.61) ... Shown are data for the on-treatment population (all the patients who had undergone randomization and received at least one dose of the assigned trial drug), with follow-up censored 5 days after permanent discontinuation of trial medication for any reason. ... One patient in the apixaban group had both an ischemic stroke and a hemorrhagic stroke."
      },
      {
        "id": "E10",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Results section, On-Treatment Analysis (PDF p.6)",
        "quote": "The risk of major bleeding was 1.71% per patientyear with apixaban and 0.94% per patient-year with aspirin (hazard ratio, 1.80; 95% CI, 1.26 to 2.57; P = 0.001) (Table 3)."
      },
      {
        "id": "E11",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Results section, On-Treatment Analysis (PDF p.6)",
        "quote": "Fatal bleeding occurred in 5 patients with apixaban and 8 patients with aspirin. Symptomatic intracranial hemorrhage occurred in 12 patients with apixaban and 15 patients with aspirin. In the on-treatment analysis, the risk of stroke or systemic embolism was 0.71% per patient-year with apixaban and 1.29% per patientyear with aspirin (hazard ratio, 0.55; 95% CI, 0.37 to 0.83; P = 0.004)."
      },
      {
        "id": "E12",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Table 4, Clinical Presentation and Management of Major Bleeding (PDF p.9)",
        "quote": "No. of major bleeding events 93 49 ... 3: Hemodynamic instability or neurologic symp‑ ... 17 (18) 13 (27) ... 3: Immediate measures needed to avoid death 9 (10) 4 (8)"
      },
      {
        "id": "E13",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Discussion section (PDF p.8)",
        "quote": "nearly 90% of all major bleeding events in patients who received apixaban were managed with nonprocedural measures only (including blood transfusion). Only 17 of 93 episodes of major bleeding (18%) in patients assigned to receive apixaban had clinical presentation with hemodynamic instability or neurologic symptoms (13 such episodes were noted with aspirin)."
      },
      {
        "id": "E14",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Discussion section (PDF p.9)",
        "quote": "only 9 of 93 patients (10%) with bleeding during apixaban therapy required immediate measures to avoid death or died from bleeding (4 such patients were receiving aspirin)."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Results section, Intention-to-Treat Analysis (PDF p.6)",
        "quote": "No significant subgroup interactions were seen for any of the prespecified subgroups of interest.16"
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Results section, Intention-to-Treat Analysis (PDF p.6)",
        "quote": "atrial fibrillation lasting longer than 24 hours or ... clinical atrial fibrillation showed results similar to ... those of the primary analysis (Table S2)."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Methods section, Trial Interventions (PDF p.3)",
        "quote": "Patients underwent randomization in a doubleblind, double-dummy fashion to receive either apixaban at a dose of 5 mg twice daily (reduced to 2.5 twice daily as indicated by product labeling3,13,14) or aspirin at a dose of 81 mg daily. If subclinical atrial fibrillation lasting more than 24 hours or clinical atrial fibrillation developed, the apixaban or aspirin was stopped, follow-up was continued, and treatment with an open-label anticoagulant was initiated."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Section 1.1 (Reduction of Risk of Stroke and Systemic Embolism in Nonvalvular Atrial Fibrillation)",
        "quote": "ELIQUIS is indicated to reduce the risk of stroke and systemic embolism in adult patients with nonvalvular atrial fibrillation."
      },
      {
        "id": "L2",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Section 2.1 (Recommended Dose in Adult Patients)",
        "quote": "The recommended dose of ELIQUIS for most patients is 5 mg taken orally twice daily. The recommended dose of ELIQUIS is 2.5 mg twice daily in patients with at least two of the following characteristics: • age greater than or equal to 80 years • body weight less than or equal to 60 kg • serum creatinine greater than or equal to 1.5 mg/dL"
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Methods section, Outcomes (PDF p.3)",
        "quote": "Stroke, systemic embolism, and major bleeding events were adjudicated by a committee of experts who were unaware of the trial-group assignments"
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Methods section, Trial Population (PDF p.2)",
        "quote": "Eligible patients had subclinical atrial fibrillation that was detected by an implanted pacemaker, defibrillator, or cardiac monitor, with at least one episode lasting 6 minutes or longer but no episodes lasting longer than 24 hours. Eligible patients also had a CHA2DS2-VASc score of 3 or higher ... Protocol amendments raised the minimum age of participants to 55 years and allowed for the enrollment of patients who were 75 years of age or older or who had a history of stroke without other risk"
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Methods section, Trial Population (PDF p.3)",
        "quote": "A total of seven patients younger than 55 years of age were enrolled under earlier versions of the protocol and were included in the final analysis. Patients were excluded if they had a history of clinical atrial fibrillation, an ongoing indication for oral anticoagulation, a history of uncorrected major bleeding in the previous 6 months, or a creatinine clearance of less than 25 ml per minute."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Methods section, Statistical Analysis (PDF p.3)",
        "quote": "We calculated that the enrollment of 4000 patients would provide the trial with a power of 80% to detect a relative reduction of 35% in the risk of stroke or systemic embolism in the apixaban group. These calculations assumed a risk of 2.75% per patient-year in the control group, a crossover frequency of 8.5%, and the occurrence of 248 primary-outcome events in the two groups. Formal interim analyses were completed after one third and two thirds of planned primaryoutcome events had occurred, and the data and safety monitoring committee recommended that the trial continue to completion. However, owing to slow enrollment and a lower-than-expected event rate, this goal was not achieved. Eventually, we could no longer resupply trial medication; therefore, without any knowledge of treatment effects, a decision was made to perform final trial follow-up visits, which were completed between May and August 2023."
      },
      {
        "id": "C5",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Methods section, Outcomes and Statistical Analysis (PDF p.3)",
        "quote": "The primary efficacy outcome, a composite of stroke and systemic embolism, was assessed in the intention-to-treat population (all the patients who had undergone randomization), with censoring of follow-up once subclinical atrial fibrillation lasting more than 24 hours or clinical atrial fibrillation developed. ... Stroke severity was assessed with the use of the score on the modified Rankin scale at the next scheduled follow-up visit occurring after a stroke. ... The primary analysis of major bleeding involved the ontreatment population. ... with stratification according to the presence or absence of two or more criteria for the lower dose of apixaban."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Funding statement (PDF p.10)",
        "quote": "Supported by grants from the Canadian Institutes of Health Research (201610PTJ-378238), the Bristol-Myers Squibb–Pfizer Alliance, the Heart and Stroke Foundation of Canada, the Canadian Stroke Prevention Intervention Network, Hamilton Health Sciences, the Accelerating Clinical Trials Network, the Population Health Research Institute, and Medtronic."
      },
      {
        "id": "F2",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Methods section, Trial Oversight and Conduct (PDF p.2)",
        "quote": "The Bristol-Myers Squibb–Pfizer Alliance provided the apixaban, aspirin, and matching placebos and funding for the trial but did not have any role in data analysis or interpretation."
      },
      {
        "id": "F3",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Abstract, Conclusions (PDF p.1)",
        "quote": "ARTESIA ClinicalTrials.gov number, NCT01938248."
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main (author accepted manuscript, St George's repository; N Engl J Med 2024;390:107-117), Discussion section (PDF p.10)",
        "quote": "However, the results of the ARTESIA trial apply directly only to patients who are already at increased risk for stroke in whom subclinical atrial fibrillation is detected by an implanted device."
      }
    ]
  },
  "noah-afnet-6": {
    "detail": {
      "baseline": [
        {
          "label": "Randomized and analysis population",
          "value": "2608 patients with AHREs were randomized across 206 sites in 18 European countries between June 24, 2016, and September 6, 2022. The modified intention-to-treat population was 2536 patients: 1270 edoxaban and 1266 placebo (patients who had undergone randomization and received at least one dose).",
          "src": [
            "B1",
            "C3"
          ]
        },
        {
          "label": "Age and sex",
          "value": "Mean age 77.5 years (SD 6.7); 67.0% were 75 or older. Women 949 (37.4%): 36.9% edoxaban vs 37.9% placebo.",
          "src": [
            "B2",
            "B3"
          ]
        },
        {
          "label": "Stroke risk",
          "value": "Median CHA2DS2-VASc score 4 (interquartile range, 3 to 5); all patients had a score of 2 or higher. Heart failure 27.4%, hypertension 86.9%, diabetes 26.9%, previous stroke or TIA 10.0%, previous myocardial infarction, PCI or CABG 26.4%.",
          "src": [
            "B2",
            "B3"
          ]
        },
        {
          "label": "Recording device",
          "value": "Pacemaker 81.7%, defibrillator 7.4%, cardiac resynchronization device 9.9%, implanted loop recorder 1.0%.",
          "src": [
            "B2"
          ]
        },
        {
          "label": "AHRE burden",
          "value": "Median duration of AHREs 2.8 hours (interquartile range, 0.8 to 9.4); median number of AHREs 2.8 in each group. 97.1% of patients with available data had AHREs with atrial rates above 200 beats per minute.",
          "src": [
            "B1",
            "B2",
            "B3"
          ]
        },
        {
          "label": "Dose reduction and aspirin indication",
          "value": "Indication for edoxaban dose reduction to 30 mg once daily at baseline in 747 (29.5%): 28.7% edoxaban vs 30.2% placebo. Indication for acetylsalicylic acid at randomization in 1367 (53.9%) overall and in each group; 683 placebo patients (53.9%) received acetylsalicylic acid.",
          "src": [
            "B2",
            "B4"
          ]
        },
        {
          "label": "Kidney function",
          "value": "Mean estimated creatinine clearance 66.0 ml/min (SD 23.4): 66.4 vs 65.7 ml/min.",
          "src": [
            "B2"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "Efficacy outcomes (modified intention-to-treat population)",
          "arms": [
            "Edoxaban (N = 1270)",
            "Placebo (N = 1266)"
          ],
          "unit": "patients with event/patient-yr (% per patient-yr)",
          "comparisons": [
            "Adjusted hazard ratio (95% CI)"
          ],
          "rows": [
            {
              "label": "Primary composite efficacy outcome: cardiovascular death, stroke, or systemic embolism",
              "values": [
                "83/2557 (3.2)",
                "101/2495 (4.0)"
              ],
              "effects": [
                "0.81 (0.60 to 1.08); P = 0.15"
              ],
              "src": [
                "E1",
                "E2"
              ]
            },
            {
              "label": "Ischemic stroke (secondary)",
              "values": [
                "22/2573 (0.9)",
                "27/2519 (1.1)"
              ],
              "effects": [
                "0.79 (0.45 to 1.39)"
              ],
              "src": [
                "E1",
                "E3"
              ]
            },
            {
              "label": "Systemic embolism (secondary)",
              "values": [
                "14/2579 (0.5)",
                "28/2515 (1.1)"
              ],
              "effects": [
                "0.51 (0.27 to 0.96)"
              ],
              "src": [
                "E1",
                "E3"
              ]
            },
            {
              "label": "Ischemic stroke or systemic embolism (secondary)",
              "values": [
                "25/2566 (1.0)",
                "38/2509 (1.5)"
              ],
              "effects": [
                "0.65 (0.39 to 1.07)"
              ],
              "src": [
                "E1",
                "E3"
              ]
            },
            {
              "label": "Cardiovascular death (secondary)",
              "values": [
                "52/2595 (2.0)",
                "57/2540 (2.2)"
              ],
              "effects": [
                "0.90 (0.62 to 1.31)"
              ],
              "src": [
                "E1",
                "E3"
              ]
            },
            {
              "label": "Major adverse cardiovascular event (secondary)",
              "values": [
                "92/2532 (3.6)",
                "102/2485 (4.1)"
              ],
              "effects": [
                "0.89 (0.67 to 1.18)"
              ],
              "src": [
                "E1"
              ]
            }
          ],
          "note": "Superiority framing: the primary efficacy outcome was tested for a difference between groups at a two-sided 5% type I error rate; no noninferiority margin was used. The difference was not statistically significant (P = 0.15). Secondary outcomes are reported without adjustment of confidence intervals for multiple comparisons, and the paper says no definitive conclusions can be drawn from these data. The systemic embolism row counts myocardial infarction (10 vs 16) and pulmonary embolism (3 vs 9) among its events. The text says strokes occurred in 22 vs 27 patients, while Table 2 labels that row ischemic stroke. The primary efficacy outcome included stroke of ischemic and hemorrhagic type.",
          "noteSrc": [
            "E1",
            "E3",
            "E4",
            "C4"
          ]
        },
        {
          "title": "Safety outcomes (modified intention-to-treat population)",
          "arms": [
            "Edoxaban (N = 1270)",
            "Placebo (N = 1266)"
          ],
          "unit": "patients with event/patient-yr (% per patient-yr)",
          "comparisons": [
            "Adjusted hazard ratio (95% CI)"
          ],
          "rows": [
            {
              "label": "Composite safety outcome: death from any cause or major bleeding",
              "values": [
                "149/2534 (5.9)",
                "114/2508 (4.5)"
              ],
              "effects": [
                "1.31 (1.02 to 1.67); P = 0.03"
              ],
              "src": [
                "E2",
                "E5"
              ]
            },
            {
              "label": "Death from any cause",
              "values": [
                "111/2595 (4.3)",
                "94/2540 (3.7)"
              ],
              "effects": [
                "1.16 (0.88 to 1.53); P = 0.28"
              ],
              "src": [
                "E5",
                "E3"
              ]
            },
            {
              "label": "Major bleeding (ISTH)",
              "values": [
                "53/2534 (2.1)",
                "25/2508 (1.0)"
              ],
              "effects": [
                "2.10 (1.30 to 3.38); P = 0.002"
              ],
              "src": [
                "E5",
                "E3"
              ]
            },
            {
              "label": "Mean number of major bleeding events per patient",
              "values": [
                "0.06 (SD 0.35)",
                "0.02 (SD 0.16)"
              ],
              "effects": [
                "3.06 (1.74 to 5.36), adjusted rate ratio; P < 0.001"
              ],
              "src": [
                "E5"
              ]
            }
          ],
          "note": "Major bleeding is a component of the composite safety outcome and is also reported on its own in Table 3 (2.1% vs 1.0% per patient-year). Counts are patients with a first event. The paper describes the higher incidence of major bleeding with edoxaban as an expected side effect of anticoagulant therapy.",
          "noteSrc": [
            "E5",
            "E6"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Sensitivity, subgroup and per-protocol analyses",
          "value": "Sensitivity analyses of the primary efficacy and safety outcomes, a subgroup analysis of the primary efficacy outcome, a per-protocol analysis, and analyses in the safety population (all randomized patients) were generally similar to the main analyses. The numbers are in the supplement, which was not available here.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "ECG-diagnosed atrial fibrillation during follow-up",
          "value": "ECG-diagnosed atrial fibrillation developed in 462 of 2536 patients (18.2%; 8.7% per patient-year). For the primary efficacy analysis, data were censored at development of atrial fibrillation documented on an ECG.",
          "src": [
            "S2",
            "C3"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Edoxaban at the dose approved in Europe for stroke prevention in atrial fibrillation, 60 mg once daily, or matching placebo, double-blind and double-dummy. Criteria for reduction to 30 mg once daily, as approved by European regulatory authorities (body weight 60 kg or less, creatinine clearance 15 to 50 ml/min, or strong P-glycoprotein inhibitors), were assessed at baseline and each later visit. The placebo tablet contained either no active compound or acetylsalicylic acid 100 mg daily, depending on accepted indications for acetylsalicylic acid.",
          "src": [
            "D1"
          ]
        },
        {
          "label": "U.S. label (SAVAYSA, v28, effective 2025-07-10)",
          "text": "The label indication for reducing stroke and systemic embolism covers patients with nonvalvular atrial fibrillation and notes a limitation of use for creatinine clearance above 95 ml/min. It does not name atrial high-rate episodes or device-detected atrial fibrillation. For nonvalvular atrial fibrillation the label lists 60 mg once daily, with 30 mg once daily for creatinine clearance 15 to 50 ml/min; the label's 30 mg criteria for patients weighing 60 kg or less or taking certain P-gp inhibitors are listed in its section on treatment of DVT and PE.",
          "src": [
            "L1",
            "L2",
            "L3"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Design and blinding",
          "value": "Investigator-initiated, event-driven, double-blind, double-dummy, randomized trial; 1:1 assignment with blocks of variable size, stratified by indication for acetylsalicylic acid. Serious adverse events were adjudicated by an independent outcome review committee unaware of trial-group assignment.",
          "src": [
            "B5",
            "C1",
            "D1"
          ]
        },
        {
          "label": "Eligibility",
          "value": "Age 65 or older, AHREs detected by implanted devices, no history of atrial fibrillation documented on an ECG, and at least one additional stroke risk factor. A qualifying AHRE had an atrial rate of at least 170 beats per minute and lasted 6 minutes or longer; there was no upper limit of duration.",
          "src": [
            "B5",
            "C2"
          ]
        },
        {
          "label": "Analysis population and censoring",
          "value": "Primary efficacy and safety outcomes were analyzed in the modified intention-to-treat population. For the primary efficacy analysis, data were censored at ECG-documented atrial fibrillation, loss to follow-up, withdrawal of consent, or unblinding; data from sites in Ukraine were censored on February 24, 2022.",
          "src": [
            "C3"
          ]
        },
        {
          "label": "Sample size",
          "value": "Initially estimated at 3400 patients, later reduced to 2538 after a planned blinded interim analysis; about 220 primary efficacy events were expected to give 80% power, assuming a hazard ratio of 0.68.",
          "src": [
            "C4"
          ]
        },
        {
          "label": "Early termination",
          "value": "Following advice from the data and safety monitoring board and the steering committee, the trial was stopped prematurely at a median follow-up of 21 months, owing to safety concerns and an informal assessment of futility for the efficacy of edoxaban. Planned enrollment had been completed, and 184 of the 220 planned primary efficacy outcome events had occurred.",
          "src": [
            "E7",
            "B6"
          ]
        }
      ],
      "funding": {
        "text": "Supported by the German Ministry of Education and Research through the German Center for Cardiovascular Research (DZHK) (grant FKZ 81X2800182) and by Daiichi Sankyo Europe, which provided the edoxaban and placebo. The funders did not participate in trial design, data collection, data analysis, or the decision to submit the manuscript. ClinicalTrials.gov NCT02618577; ISRCTN17309850.",
        "src": [
          "F1",
          "F2",
          "F3"
        ]
      },
      "limitations": [
        {
          "text": "The authors note that, because of premature termination after 184 of the 220 originally planned primary efficacy outcome events, the trial does not have sufficient power to detect or rule out a small beneficial effect of oral anticoagulation on stroke prevention.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "The authors note that the generalizability of the edoxaban findings to other oral anticoagulants is not known.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "The authors note that the trial enrolled predominantly White patients in Europe, and results may differ in other racial and ethnic groups; ethnic group and race were not systematically recorded.",
          "src": [
            "LM1",
            "B1"
          ]
        },
        {
          "text": "The authors note that the protocol did not define a time limit between detection of AHREs and randomization, although the intention was to enroll patients soon after detection.",
          "src": [
            "LM2"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "B1",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Results section, Patients (PDF p.6)",
        "quote": "Between June 24, 2016, and September 6, 2022, a total of 2608 patients with AHREs underwent randomization across 206 sites in 18 European countries. The modified intention-to-treat population consisted of 2536 patients, including 1270 patients in the edoxaban group and 1266 patients in the placebo group (Fig. 1). ... The median duration of AHREs was 2.8 hours ... The median number of AHREs was 2.8 in each group. ... Ethnic group and race were not systematically recorded"
      },
      {
        "id": "B2",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Table 1, Demographic and Clinical Characteristics of the Patients at Baseline (PDF p.9)",
        "quote": "Age — yr 77.4±6.5 77.5±6.8 77.5±6.7 ... Age ≥75 yr — no./total no. (%) 845/1270 (66.5) 855/1266 (67.5) 1700/2536 (67.0) ... Female sex — no./total no. (%) 469/1270 (36.9) 480/1266 (37.9) 949/2536 (37.4) ... Pacemaker 1017/1270 (80.1) 1055/1266 (83.3) 2072/2536 (81.7) ... Defibrillator 100/1270 (7.9) 88/1266 (7.0) 188/2536 (7.4) ... Cardiac resynchronization device 138/1270 (10.9) 113/1266 (8.9) 251/2536 (9.9) ... Implanted loop recorder 15/1270 (1.2) 10/1266 (0.8) 25/2536 (1.0) ... Median duration of AHREs (IQR) — hr† 2.8 (0.8–9.2) 2.8 (0.7–9.5) 2.8 (0.8–9.4) ... AHREs with atrial rates >200 beats/ min 918/944 (97.2) 896/925 (96.9) 1814/1869 (97.1) ... Median CHA2DS2-VASc score (IQR)‡ 4 (3–5) 4 (3–5) 4 (3–5) ... Heart failure — no./total no. (%)§ 361/1270 (28.4) 335/1266 (26.5) 696/2536 (27.4) ... Hypertension — no./total no. (%)¶ 1096/1270 (86.3) 1109/1266 (87.6) 2205/2536 (86.9) ... Diabetes mellitus — no./total no. (%) 350/1270 (27.6) 331/1266 (26.1) 681/2536 (26.9) ... Previous stroke or transient ischemic attack 122/1270 (9.6) 131/1266 (10.3) 253/2536 (10.0) ... Previous myocardial infarction, PCI, or CABG 353/1270 (27.8) 316/1266 (25.0) 669/2536 (26.4) ... Indication for acetylsalicylic acid at random 684/1270 (53.9) 683/1266 (53.9) 1367/2536 (53.9) ... Indication for edoxaban dose reduction to 365/1270 (28.7) 382/1266 (30.2) 747/2536 (29.5) ... Estimated creatinine clearance — ml/min 66.4±23.6 65.7±23.2 66.0±23.4 ... 30 mg once daily — no./total no. (%)‖ ... All the patients in the trial had a CHA2DS2-VASc score of 2 or higher."
      },
      {
        "id": "B3",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Abstract, Results (PDF p.2)",
        "quote": "The mean age was 78 years, 37.4% were women, and the median duration of AHREs was 2.8 hours."
      },
      {
        "id": "B4",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Results section, Patients (PDF p.6)",
        "quote": "Among the 1266 patients in the placebo group, 683 (53.9%) received acetylsalicylic acid."
      },
      {
        "id": "B5",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Abstract, Methods (PDF p.2)",
        "quote": "We conducted an event-driven, double-blind, double-dummy, randomized trial involving patients 65 years of age or older who had AHREs lasting for at least 6 minutes and who had at least one additional risk factor for stroke. Patients were randomly assigned in a 1:1 ratio to receive edoxaban or placebo."
      },
      {
        "id": "B6",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Abstract, Results (PDF p.2)",
        "quote": "The trial was terminated early, at a median follow-up of 21 months, on the basis of safety concerns and the results of an independent, informal assessment of futility for the efficacy of edoxaban; at termination, the planned enrollment had been completed."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Table 2, Efficacy Outcomes (PDF p.10)",
        "quote": "Primary composite efficacy outcome† 83/2557 (3.2) 101/2495 (4.0) 0.81 (0.60 to 1.08)‡ ... Ischemic stroke 22/2573 (0.9) 27/2519 (1.1) 0.79 (0.45 to 1.39) ... Systemic embolism 14/2579 (0.5) 28/2515 (1.1) 0.51 (0.27 to 0.96) ... Myocardial infarction 10/2589 (0.4) 16/2524 (0.6) ... Pulmonary embolism 3/2589 (0.1) 9/2533 (0.4) ... Cardiovascular death 52/2595 (2.0) 57/2540 (2.2) 0.90 (0.62 to 1.31) ... Major adverse cardiovascular event§ 92/2532 (3.6) 102/2485 (4.1) 0.89 (0.67 to 1.18) ... Ischemic stroke or systemic embolism 25/2566 (1.0) 38/2509 (1.5) 0.65 (0.39 to 1.07) ... fidence intervals for the differences between the trial groups with respect to the secondary outcomes have not been adjusted for multiple comparisons. ... The primary efficacy outcome was a first occurrence of a composite of cardiovascular death, stroke (including ischemic and hemorrhagic stroke), or systemic embolism. ... P = 0.15."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Results section, Primary Outcomes (PDF p.8)",
        "quote": "A primary efficacy outcome event occurred in 83 of 1270 patients (3.2% per patient-year) in the edoxaban group and in 101 of 1266 patients (4.0% per patient-year) in the placebo group (hazard ratio, 0.81; 95% confidence interval [CI], 0.60 to 1.08; P = 0.15) (Table 2 and Fig. 2A). A safety outcome event occurred in 149 of 1270 patients (5.9% per patient-year) in the edoxaban group and in 114 of 1266 patients (4.5% per patient-year) in the placebo group (hazard ratio, 1.31; 95% CI, 1.02 to 1.67; P = 0.03)"
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Results section, Secondary Outcomes and Primary Outcomes (PDF p.8)",
        "quote": "Strokes occurred in 22 patients (0.9% per patient-year) in the edoxaban group and in 27 patients (1.1% per patient-year) in the placebo group (Table 2). Systemic embolism occurred in 14 patients (0.5% per patient-year) in the edoxaban group and in 28 patients (1.1% per patient ... year) in the placebo group. A composite of ... stroke or systemic embolism occurred in 25 patients (1.0% per patient-year) in the edoxaban group and in 38 patients (1.5% per patient-year) in the placebo group (hazard ratio, 0.65; 95% CI, 0.39 to 1.07). Cardiovascular death occurred in 52 patients (2.0% per patient-year) in the edoxaban group and in 57 patients (2.2% per patient ... year) in the placebo group (Table 2). Major bleeding was reported in 53 patients in the edoxaban group and in 25 patients in the placebo group (hazard ratio, 2.10; 95% CI, 1.30 to 3.38). Death from any cause occurred in 111 patients in the edoxaban group and in 94 patients in the placebo group (hazard ratio, 1.16; 95% CI, 0.88 to 1.53) (Table 3)."
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Methods section, Statistical Analysis (PDF p.5)",
        "quote": "There was no prespecified plan for adjustment of the widths of the confidence intervals with respect to the differences between the groups in the secondary outcomes, and no definitive conclusions can be drawn from these data."
      },
      {
        "id": "E5",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Table 3, Safety Outcomes (PDF p.12)",
        "quote": "Composite safety outcome† 149/2534 (5.9) 114/2508 (4.5) 1.31 (1.02 to 1.67) 0.03 ... Death from any cause 111/2595 (4.3) 94/2540 (3.7) 1.16 (0.88 to 1.53) 0.28 ... Major bleeding 53/2534 (2.1) 25/2508 (1.0) 2.10 (1.30 to 3.38) 0.002 ... Mean no. of major bleeding 0.06±0.35 0.02±0.16 3.06 (1.74 to 5.36)‡ <0.001 ... The numbers of patients summarized here indicate patients with a first occurrence of an event. ... The safety outcome was a composite of death from any cause or major bleeding, as defined by the International Society on Thrombosis and Hemostasis.14,15 ... These data are the adjusted rate ratio and 95% confidence interval."
      },
      {
        "id": "E6",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Discussion section (PDF p.10)",
        "quote": "The higher incidence of major bleeding among patients in the edoxaban group in our trial was an expected side effect of anticoagulant thera"
      },
      {
        "id": "E7",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Results section, Primary Outcomes (PDF p.8)",
        "quote": "the trial was stopped prematurely, at a median follow-up of 21 months, owing to safety concerns and the results of an informal assessment of futility for the efficacy of edoxaban. At the time of termination of the trial, the planned enrollment had been completed, and 184 of the 220 planned primary efficacy outcome events had occurred during a median follow-up of 21 months per patient in both groups"
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Results section, Primary Outcomes (PDF p.8)",
        "quote": "The results of sensitivity analyses of the primary efficacy outcome and the safety outcome, a subgroup analysis of the primary efficacy outcome, and a per-protocol analysis of the primary efficacy outcome and the safety outcome, as well as the results of the primary efficacy outcome and safety outcome analyses in the safety population (all the patients who underwent randomization) were generally similar to those of the primary efficacy outcome and safety outcome analyses (Fig. S1 and Tables S4, S5, and S6)."
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Abstract, Results (PDF p.2)",
        "quote": "ECG-diagnosed atrial fibrillation developed in 462 of 2536 patients (18.2% total, 8.7% per patient-year)."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Methods section, Intervention (PDF p.4)",
        "quote": "Eligible patients were randomly assigned in a 1:1 ... ratio to receive edoxaban (anticoagulation) or ... Anticoagulation consisted of the factor Xa ... inhibitor edoxaban at the dose approved for the ... prevention of stroke in patients with atrial fibril- ... 60 mg once daily). Criteria for a dose re- ... duction to 30 mg once daily, as approved by ... European regulatory authorities (a body weight ... of ≤60 k ... g, a creatinine clearance of 15 to 50 ml ... per minute, or the concomitant use of strong ... P-glycoprotein inhibitors), were assessed at the ... baseline visit and at each subsequent visit, and ... appropriate do ... se adjustments were made. ... The placebo group received a ... double-dummy placebo tablet that contained ei- ... ther no active compound or acetylsalicylic acid at ... a dose of 100 mg daily; the tablet that a patient ... received was determined on the basis of the ac- ... cepted indi"
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Methods section, Trial Design and Oversight (PDF p.3)",
        "quote": "This investigator-initiated, double-blind, doubledummy, randomized trial was conducted in 18 European countries. ... All reports of serious adverse events were adjudicated by an independent outcome review committee whose members were unaware of the trial-group assignments."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Methods section, Patients (PDF p.4)",
        "quote": "Eligible patients were 65 years of age or older ... with AHREs detected by implanted devices and ... no history of atrial fibrillation as documented ... on an electrocardiogram (ECG). ... A qualifying AHRE had to involve an ... atrial rate of at least 170 beats per minute and ... had to last 6 minutes or longer; there was no ... upper limit of duration of the AHRE."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Methods section, Statistical Analysis (PDF p.5)",
        "quote": "The analyses of the primary efficacy outcome and the safety outcome were performed in the modified intention-to-treat population, which included all the patients who had undergone randomization and received at least one dose of edoxaban or placebo. For the primary efficacy analysis, data were censored at the time of development of atrial fibrillation (as documented on an ECG), loss to follow-up, withdrawal of consent, or unblinding of the trial ... sites in Ukraine were censored on February 24, ... 2022"
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Methods section, Statistical Analysis (PDF p.5)",
        "quote": "The sample size was initially estimated to be 3400 patients and was subsequently reduced to 2538 patients on the basis of a planned, blinded interim analysis ... We estimated that approximately 220 primary efficacy outcome events would need to occur to provide the trial with 80% power to detect a difference between the trial groups. ... a 32% risk reduction in the occurrence of a primary efficacy outcome event with edoxaban as compared with placebo (an assumed hazard ratio of 0.68) ... the primary efficacy outcome was tested for a difference between the groups at an overall two-sided type I error rate of 5%."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "SAVAYSA label (DailyMed setid e77d3400-56ad-11e3-949a-0800200c9a66, v28, effective 2025-07-10), Section 1.1 (Reduction in the Risk of Stroke and Systemic Embolism in Nonvalvular Atrial Fibrillation)",
        "quote": "SAVAYSA is indicated to reduce the risk of stroke and systemic embolism (SE) in patients with nonvalvular atrial fibrillation (NVAF). Limitation of Use for NVAF SAVAYSA should not be used in patients with CrCL > 95 mL/min"
      },
      {
        "id": "L2",
        "doc": "label",
        "locus": "SAVAYSA label (DailyMed setid e77d3400-56ad-11e3-949a-0800200c9a66, v28, effective 2025-07-10), Section 2.1 (Nonvalvular Atrial Fibrillation)",
        "quote": "The recommended dose of SAVAYSA is 60 mg taken orally once daily ... Reduce SAVAYSA dose to 30 mg once daily in patients with CrCL 15 to 50 mL/min"
      },
      {
        "id": "L3",
        "doc": "label",
        "locus": "SAVAYSA label (DailyMed setid e77d3400-56ad-11e3-949a-0800200c9a66, v28, effective 2025-07-10), Section 2.2 (Treatment of Deep Vein Thrombosis and Pulmonary Embolism)",
        "quote": "Reduce SAVAYSA dose to 30 mg once daily in patients with CrCL 15 to 50 mL/min, patients who weigh less than or equal to 60 kg, or patients who are taking certain concomitant P-gp inhibitor medications"
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Funding statement (PDF p.12)",
        "quote": "Supported by the German Ministry of Education and Research through the German Center for Cardiovascular Research (DZHK), Berlin, Germany (grant FKZ 81X2800182), and by Daiichi Sankyo Europe."
      },
      {
        "id": "F2",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Methods section, Trial Design and Oversight (PDF p.3)",
        "quote": "Daiichi Sankyo Europe, the manufacturer of edoxaban, provided the doses of edoxaban and placebo to AFNET. Daiichi Sankyo Europe and the German Center for Cardiovascular Research funded the trial but did not participate in the trial design, data collection, or data analysis, nor in the decision to submit the manuscript for publication."
      },
      {
        "id": "F3",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Abstract, Conclusions (PDF p.2)",
        "quote": "NOAH-AFNET 6 ClinicalTrials.gov number, NCT02618577; ISRCTN number, ISRCTN17309850."
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Discussion section, limitations (PDF p.11)",
        "quote": "This trial has several limitations. First, owing to the premature termination of the trial after the accrual of 184 of the 220 originally planned primary efficacy outcome events, the trial does not have sufficient power to detect or rule out a small beneficial effect of oral anticoagulation on the prevention of stroke. Second, the generalizability of these findings with edoxaban to other ... is not known. ... Our trial enrolled predominantly White patients in Europe; results may differ in other racial and ethnic groups."
      },
      {
        "id": "LM2",
        "doc": "main",
        "locus": "Main (publisher's PDF, Amsterdam UMC repository; N Engl J Med 2023;389:1167-1179), Discussion section, limitations (PDF p.12)",
        "quote": "Finally, although the protocol did not define a time limit between the detection of AHREs and randomization, the intention was that patients would be enrolled soon after the detection of the rhythm disturbance"
      }
    ]
  },
  "elan": {
    "detail": {
      "baseline": [
        {
          "label": "Randomized and analyzed",
          "value": "2032 participants were enrolled at 103 sites in 15 countries between November 6, 2017, and September 12, 2022, from 36,643 screened. 19 were excluded from the analysis (13 enrolled at a site closed for nonadherence to Good Clinical Practice guidelines, 5 declined post hoc consent, 1 randomized twice), leaving 2013 in the modified intention-to-treat population: 1006 early and 1007 later.",
          "src": [
            "B2",
            "B3"
          ]
        },
        {
          "label": "Age and sex",
          "value": "Median age 77 years (interquartile range, 70 to 84): 77 (70-84) early vs 78 (71-84) later. Women 915 (45%): 459 (45.6%) vs 456 (45.3%).",
          "src": [
            "B4",
            "B5"
          ]
        },
        {
          "label": "Stroke severity by infarct size",
          "value": "Severity was set by site investigators from imaging before randomization. Early vs later: minor 378 (37.6%) vs 374 (37.1%); moderate 399 (39.7%) vs 397 (39.4%); major 229 (22.8%) vs 236 (23.4%). Minor was an infarct of 1.5 cm or smaller; moderate was an infarct in the distribution of a cortical superficial branch of the middle, anterior or posterior cerebral artery; larger infarcts in these distributions, or brain-stem or cerebellar infarcts larger than 1.5 cm, were major.",
          "src": [
            "B7",
            "C1",
            "B6"
          ]
        },
        {
          "label": "Stroke severity by NIHSS",
          "value": "Median NIHSS score 5 (interquartile range, 2 to 11) at admission and 3 (interquartile range, 1 to 6) at randomization.",
          "src": [
            "B4"
          ]
        },
        {
          "label": "Stroke risk and history",
          "value": "Median CHA2DS2-VASc score 5 (interquartile range, 4 to 6) in each group. Early vs later: prior ischemic stroke 12.7% vs 13.9%; TIA 4.5% vs 5.1%; systemic embolism 1.9% vs 3.1%; hypertension 68.6% vs 66.8%; diabetes 18.4% vs 16.0%. Prestroke modified Rankin score 0-2 in 889/1005 (88.5%) vs 898/1006 (89.3%).",
          "src": [
            "B8"
          ]
        },
        {
          "label": "Acute stroke treatment and region",
          "value": "Early vs later: thrombolysis 391/986 (39.7%) vs 377/987 (38.2%); thrombectomy 207/986 (21.0%) vs 232/987 (23.5%). Central Europe 61.1% vs 61.4%; United Kingdom and Ireland 24.8% vs 24.8%; Japan 9.8% vs 9.2%. About 50% were receiving aspirin at screening.",
          "src": [
            "B9",
            "B11"
          ]
        },
        {
          "label": "Treatment received as planned",
          "value": "Treatment started according to the protocol in 949 early and 935 later participants. Did not start treatment: 8 vs 16. Started outside the planned window: 49 vs 56.",
          "src": [
            "C11"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "Primary outcome and secondary outcomes at 30 days (modified intention-to-treat population)",
          "arms": [
            "Early DOAC (N = 1006)",
            "Later DOAC (N = 1007)"
          ],
          "unit": "events/participants with data (%)",
          "comparisons": [
            "Adjusted odds ratio (95% CI)",
            "Adjusted risk difference, percentage points (95% CI)"
          ],
          "rows": [
            {
              "label": "Primary outcome: composite of recurrent ischemic stroke, systemic embolism, major extracranial bleeding, symptomatic intracranial hemorrhage, or vascular death",
              "values": [
                "29/1006 (2.9)",
                "41/1007 (4.1)"
              ],
              "effects": [
                "0.70 (0.44 to 1.14)",
                "−1.18 (−2.84 to 0.47)"
              ],
              "src": [
                "E1",
                "E2",
                "E3"
              ]
            },
            {
              "label": "Major extracranial bleeding",
              "values": [
                "3/984 (0.3)",
                "5/991 (0.5)"
              ],
              "effects": [
                "0.63 (0.15 to 2.38)",
                "−0.25 (−0.90 to 0.41)"
              ],
              "src": [
                "E4",
                "E7"
              ]
            },
            {
              "label": "Symptomatic intracranial hemorrhage",
              "values": [
                "2/984 (0.2)",
                "2/991 (0.2)"
              ],
              "effects": [
                "1.02 (0.16 to 6.59)",
                "0.01 (−0.52 to 0.53)"
              ],
              "src": [
                "E4",
                "E7"
              ]
            },
            {
              "label": "Recurrent ischemic stroke",
              "values": [
                "14/984 (1.4)",
                "25/991 (2.5)"
              ],
              "effects": [
                "0.57 (0.29 to 1.07)",
                "−1.14 (−2.41 to 0.13)"
              ],
              "src": [
                "E4",
                "E7"
              ]
            },
            {
              "label": "Systemic embolism",
              "values": [
                "4/984 (0.4)",
                "9/991 (0.9)"
              ],
              "effects": [
                "0.48 (0.14 to 1.42)",
                "−0.55 (−1.34 to 0.23)"
              ],
              "src": [
                "E4",
                "E7"
              ]
            },
            {
              "label": "Vascular death",
              "values": [
                "11/984 (1.1)",
                "10/991 (1.0)"
              ],
              "effects": [
                "1.12 (0.47 to 2.65)",
                "0.13 (−0.84 to 1.09)"
              ],
              "src": [
                "E4",
                "E7"
              ]
            },
            {
              "label": "Nonmajor bleeding",
              "values": [
                "30/984 (3.0)",
                "27/991 (2.7)"
              ],
              "effects": [
                "1.13 (0.67 to 1.93)",
                "Not shown"
              ],
              "src": [
                "E4"
              ]
            },
            {
              "label": "Modified Rankin scale score 2 or less",
              "values": [
                "624/997 (62.6)",
                "626/1000 (62.6)"
              ],
              "effects": [
                "0.93 (0.79 to 1.09)",
                "Not shown"
              ],
              "src": [
                "E4",
                "E6"
              ]
            }
          ],
          "note": "No superiority or noninferiority hypothesis was tested, and there was no noninferiority margin; the planned interval width of at least 2.0 percentage points was an anchor for planning only. Confidence intervals were not adjusted for multiplicity. For the primary outcome, data were imputed for 22 early and 16 later participants, which is why its denominators are 1006 and 1007 while the secondary 30-day rows use 984 and 991. The abstract and Discussion round the primary interval to 2.8 percentage points lower to 0.5 percentage points higher. The modified Rankin odds ratio comes from ordinal logistic regression. Nonvascular deaths before 30 days: 13 early and 11 later.",
          "noteSrc": [
            "C6",
            "C7",
            "E3",
            "E6",
            "E12",
            "E2",
            "E7"
          ]
        },
        {
          "title": "Composite and secondary outcomes at 90 days",
          "arms": [
            "Early DOAC (N = 1006)",
            "Later DOAC (N = 1007)"
          ],
          "unit": "events/participants with data (%)",
          "comparisons": [
            "Adjusted odds ratio (95% CI)",
            "Adjusted risk difference, percentage points (95% CI)"
          ],
          "rows": [
            {
              "label": "Composite outcome at 90 days (exploratory; not a prespecified secondary outcome)",
              "values": [
                "36 (3.7)",
                "54 (5.6)"
              ],
              "effects": [
                "0.65 (0.42 to 0.99)",
                "−1.92 (−3.82 to −0.02)"
              ],
              "src": [
                "E8",
                "E9"
              ]
            },
            {
              "label": "Major extracranial bleeding",
              "values": [
                "3/968 (0.3)",
                "8/965 (0.8)"
              ],
              "effects": [
                "0.40 (0.10 to 1.31)",
                "−0.61 (−1.37 to 0.14)"
              ],
              "src": [
                "E5",
                "E8"
              ]
            },
            {
              "label": "Symptomatic intracranial hemorrhage",
              "values": [
                "2/968 (0.2)",
                "2/965 (0.2)"
              ],
              "effects": [
                "1.00 (0.15 to 6.45)",
                "0.00 (−0.54 to 0.53)"
              ],
              "src": [
                "E5",
                "E8"
              ]
            },
            {
              "label": "Recurrent ischemic stroke",
              "values": [
                "18/968 (1.9)",
                "30/965 (3.1)"
              ],
              "effects": [
                "0.60 (0.33 to 1.06)",
                "−1.29 (−2.72 to 0.13)"
              ],
              "src": [
                "E5",
                "E8"
              ]
            },
            {
              "label": "Systemic embolism",
              "values": [
                "4/968 (0.4)",
                "10/965 (1.0)"
              ],
              "effects": [
                "0.42 (0.12 to 1.21)",
                "−0.70 (−1.53 to 0.13)"
              ],
              "src": [
                "E5",
                "E8"
              ]
            },
            {
              "label": "Vascular death",
              "values": [
                "17/968 (1.8)",
                "16/965 (1.7)"
              ],
              "effects": [
                "1.04 (0.52 to 2.08)",
                "0.07 (−1.13 to 1.27)"
              ],
              "src": [
                "E5",
                "E8"
              ]
            },
            {
              "label": "Death from any cause",
              "values": [
                "45/994 (4.5)",
                "48/995 (4.8)"
              ],
              "effects": [
                "0.93 (0.61 to 1.43)",
                "Not shown"
              ],
              "src": [
                "E5"
              ]
            },
            {
              "label": "Nonmajor bleeding",
              "values": [
                "39/968 (4.0)",
                "41/965 (4.2)"
              ],
              "effects": [
                "0.94 (0.59 to 1.47)",
                "Not shown"
              ],
              "src": [
                "E5"
              ]
            },
            {
              "label": "Modified Rankin scale score 2 or less",
              "values": [
                "659/989 (66.6)",
                "654/994 (65.8)"
              ],
              "effects": [
                "0.93 (0.79 to 1.09)",
                "Not shown"
              ],
              "src": [
                "E5",
                "E6"
              ]
            },
            {
              "label": "Any serious adverse event",
              "values": [
                "132/947 (13.9)",
                "157/993 (15.8)"
              ],
              "effects": [
                "Not calculated by the same methods",
                "Not shown"
              ],
              "src": [
                "E5",
                "E6"
              ]
            }
          ],
          "note": "The 90-day composite was not prespecified as a secondary outcome, so the authors call it exploratory. Its risk-difference interval, −3.82 to −0.02, lies just below zero, but the intervals were not adjusted for multiplicity and the paper says they should not be used for hypothesis testing. Figure 2 prints the 90-day column denominators as early 968 and later 965; one death at day 99 is not counted in the secondary outcomes.",
          "noteSrc": [
            "E9",
            "E8",
            "E6"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Prespecified subgroups",
          "value": "Subgroup analyses for the primary outcome used the stratification factors with an interaction term. No apparent heterogeneity was observed, but the trial was not powered for subgroups. The forest plot is in the supplement, which was not available here.",
          "src": [
            "S1",
            "S3"
          ]
        },
        {
          "label": "Sensitivity and per-protocol analyses",
          "value": "Sensitivity analyses of the primary outcome under several assumptions and models, and per-protocol results, were similar to the main analysis (supplementary tables, not available here).",
          "src": [
            "S2"
          ]
        }
      ],
      "dosing": [
        {
          "label": "Timing in the trial",
          "text": "Any DOAC with marketing authorization for stroke prevention in atrial fibrillation in the trial-site country was allowed, at the appropriate dose. Early: within 48 hours after stroke onset for minor or moderate stroke, on day 6 or 7 for major stroke. Later: day 3 or 4 for minor stroke, day 6 or 7 for moderate stroke, day 12, 13 or 14 for major stroke. Severity was defined by infarct size on imaging.",
          "src": [
            "C3",
            "C1"
          ]
        },
        {
          "label": "U.S. DOAC labels",
          "text": "The trial compared timing strategies rather than specific DOACs; which DOACs and doses were used is reported only in a supplementary table not available here. No U.S. DOAC label is cited here, because the labels reviewed did not address the timing of first DOAC initiation after acute ischemic stroke.",
          "src": [
            "C3",
            "B11"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Design and blinding",
          "value": "Investigator-initiated, open-label, randomized 1:1 with a deterministic minimization method stratified by age (under 70 or 70 and older), infarct size, NIHSS score (under 10 or 10 and above) and trial site. Potential outcome events were found by telephone interviews by an assessor unaware of assignment and adjudicated by an independent clinical events committee unaware of assignment.",
          "src": [
            "B1",
            "C14",
            "C4",
            "C5"
          ]
        },
        {
          "label": "Eligibility",
          "value": "Ischemic stroke with permanent, persistent or paroxysmal nonvalvular atrial fibrillation, or atrial fibrillation diagnosed during the stroke admission. Therapeutic anticoagulation at stroke onset was not allowed, except prophylactic low-molecular-weight heparin. Petechial hemorrhage in the infarct was allowed; confluent parenchymal hematoma or hemorrhage remote from the infarct was not.",
          "src": [
            "C13",
            "C2"
          ]
        },
        {
          "label": "Analysis population and missing data",
          "value": "Modified intention-to-treat: enrolled participants not excluded, analyzed by assigned group. Participants who died from nonvascular causes without a preceding primary-outcome event had their outcome set to missing; missing outcomes were imputed with chained equations over 50 data sets. Models included all stratification factors except trial site.",
          "src": [
            "C8",
            "C9"
          ]
        },
        {
          "label": "Sample size",
          "value": "1802 participants were needed for the planned precision, assuming a 30-day primary-outcome event in 5.0% later and 4.5% early; 2000 were planned to allow for missing data, and 2013 were analyzed.",
          "src": [
            "C7",
            "B3"
          ]
        }
      ],
      "funding": {
        "text": "Supported by the Swiss National Science Foundation (grants 32003B_197009 and 32003B_169975), the Swiss Heart Foundation, the Stroke Association in the United Kingdom (2017/02) and the Intramural Research Fund (20-4-5) for Cardiovascular Diseases of the National Cerebral and Cardiovascular Center, Japan. The funding bodies had no role in design, data handling or writing, and there was no industry involvement. ClinicalTrials.gov NCT03148457.",
        "src": [
          "F1",
          "F2",
          "F3"
        ]
      },
      "limitations": [
        {
          "text": "The authors list the exclusion of people already receiving therapeutic anticoagulation at baseline and the low median NIHSS score at randomization among the limitations.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "The trial had limited power for subgroups, so the authors say no conclusions can be drawn from the subgroup results.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "No data on ethnic group and race were collected; the population was predominantly from European centers, and the authors say extrapolation to other populations may not be possible.",
          "src": [
            "LM1",
            "LM2"
          ]
        },
        {
          "text": "Stroke severity classification was not centrally adjudicated.",
          "src": [
            "LM2"
          ]
        },
        {
          "text": "People with parenchymal hemorrhage type 1 or 2 (Heidelberg classification) at randomization were not included, so the authors cannot comment on early anticoagulation in that group.",
          "src": [
            "LM3"
          ]
        },
        {
          "text": "Treatment was open-label; outcome assessment and adjudication were done by people unaware of assignment.",
          "src": [
            "B1",
            "LM4",
            "C5"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "B1",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Abstract, Methods (PDF p.1)",
        "quote": "We performed an investigator-initiated, open-label trial at 103 sites in 15 countries. Participants were randomly assigned in a 1:1 ratio to early anticoagulation (within 48 hours after a minor or moderate stroke or on day 6 or 7 after a major stroke) or later anticoagulation (day 3 or 4 after a minor stroke, day 6 or 7 after a moderate stroke, or day 12, 13, or 14 after a major stroke)."
      },
      {
        "id": "B2",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Results section, Participants and Treatment (PDF p.4)",
        "quote": "A total of 36,643 participants were screened and 2032 participants were enrolled at 103 sites in 15 countries between November 6, 2017, and September 12, 2022."
      },
      {
        "id": "B3",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Results section, Participants and Treatment (PDF p.4)",
        "quote": "Of these participants, 19 were excluded from the analysis; of these 19 participants, 13 had been enrolled at a trial site that had to be closed prematurely because of nonadherence to Good Clinical Practice guidelines, 5 declined to provide post hoc consent, and 1 underwent randomization twice (on the same occasion). This resulted in 2013 participants in the modified intention-to-treat population, 1006 of whom were assigned to early treatment and 1007 of whom were assigned to later treatment."
      },
      {
        "id": "B4",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Results section, Participants and Treatment (PDF p.4)",
        "quote": "The median age was 77 years (interquartile range, 70 to 84), 915 participants (45%) were female, and the median NIHSS score was 5 (interquartile range, 2 to 11) at admission and 3 (interquartile range, 1 to 6) at randomization."
      },
      {
        "id": "B5",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Table 1, baseline characteristics (PDF p.6)",
        "quote": "Median age (IQR) — yr 77 (70–84) 78 (71–84) ... Female sex — no. (%) 459 (45.6) 456 (45.3)"
      },
      {
        "id": "B6",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Results section, Participants and Treatment (PDF p.5)",
        "quote": "ticipants in the early-treatment group and 37% in the later-treatment group had had a minor stroke; 40% and 39%, respectively, had had a moderate stroke; and 23% in each group had had a major stroke."
      },
      {
        "id": "B7",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Table 1, stroke severity according to infarct size (PDF p.6)",
        "quote": "Minor 378 (37.6) 374 (37.1) ... Moderate 399 (39.7) 397 (39.4) ... Major 229 (22.8) 236 (23.4)"
      },
      {
        "id": "B8",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Table 1, medical history, CHA2DS2-VASc and prestroke modified Rankin scale (PDF p.6)",
        "quote": "Ischemic stroke 128 (12.7) 140 (13.9) ... Transient ischemic attack 45 (4.5) 51 (5.1) ... Systemic embolism 19 (1.9) 31 (3.1) ... Hypertension 690 (68.6) 673 (66.8) ... Myocardial infarction 80 (8.0) 87 (8.6) ... Diabetes 185 (18.4) 161 (16.0) ... Median CHA2DS2-VASc score (IQR)† 5 (4–6) 5 (4–6) ... 0–2 889/1005 (88.5) 898/1006 (89.3)"
      },
      {
        "id": "B9",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Table 1, initial treatment for stroke and region (PDF p.6)",
        "quote": "Thrombolysis 391/986 (39.7) 377/987 (38.2) ... Thrombectomy 207/986 (21.0) 232/987 (23.5) ... Central Europe 615 (61.1) 618 (61.4) ... United Kingdom and Ireland 249 (24.8) 250 (24.8) ... Japan 99 (9.8) 93 (9.2)"
      },
      {
        "id": "B11",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Results section, Participants and Treatment (PDF p.5)",
        "quote": "Approximately 50% of the participants were receiving aspirin at the time of screening. ... DOACs used and doses are provided in Table S2."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Methods section, Participants (PDF p.3)",
        "quote": "An infarct of 1.5 cm or smaller was defined as minor; an infarct in the distribution of a cortical superficial branch of the middle, anterior, or ... posterior cerebral artery was defined as moderate; and larger infarcts in the distribution of these arteries or a brain-stem or cerebellar infarct larger than 1.5 cm were defined as major"
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Methods section, Participants (PDF p.3)",
        "quote": "Intravenous thrombolysis or thrombectomy before randomization was allowed, but therapeutic anticoagulation at stroke onset was not allowed, with the exception of prophylactic administration of low-molecular-weight heparin for the prevention of venous thromboembolism. Petechial hemorrhage within infarcted brain tissue was not an exclusion criterion for enrollment, but confluent parenchymal hematoma within infarcted brain tissue or intracranial hemorrhage remote from infarcted tissues was not allowed."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Methods section, Trial Treatment (PDF p.3)",
        "quote": "Any DOAC with marketing authorization for the prevention of stroke and systemic embolism in the trial-site country was allowed, at the appropriate dose. Early treatment was defined as initiation of a DOAC within 48 hours after stroke onset in participants with minor or moderate stroke and on day 6 or 7 in those with major stroke. Later treatment was defined as initiation of a DOAC in participants with a minor stroke on day 3 or 4 after stroke onset, in participants with a moderate stroke on day 6 or 7, and in participants with a major stroke on day 12, 13, or 14."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Methods section, Outcomes (PDF p.3)",
        "quote": "Potential outcome events were identified through standardized telephone interviews by an assessor who was unaware of the trial-group assignments."
      },
      {
        "id": "C5",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Methods section, Outcomes (PDF p.3)",
        "quote": "An independent clinical events committee whose members were unaware of the trial-group assignments reviewed all potential outcome events for final adjudication."
      },
      {
        "id": "C6",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Methods section, Statistical Analysis (PDF p.3)",
        "quote": "no statistical hypotheses as to superiority, inferiority, or noninferiority were tested."
      },
      {
        "id": "C7",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Methods section, Statistical Analysis (PDF p.4)",
        "quote": "With 1802 participants, we assumed that a primary-outcome event would occur in 5.0% of the participants in the control group (the later-treatment group) and 4.5% of those in the experimental group (the early-treatment group) within 30 days, and the expected width of the 95% confidence interval for the between-group difference would be at least 2.0 percentage points. This interval served as an anchor for planning but not as a noninferiority margin. To account for possible missing outcome data, we planned to enroll 2000 participants."
      },
      {
        "id": "C8",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Methods section, Statistical Analysis (PDF p.4)",
        "quote": "The primary analysis, which was based on the modified intention-to-treat principle (because of exclusion of one trial site, incorrect enrollment, or declined consent), involved all the enrolled participants according to their assigned treatment group who were not excluded."
      },
      {
        "id": "C9",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Methods section, Statistical Analysis (PDF p.4)",
        "quote": "All stratification factors except trial site were included as covariates in all models. ... Outcomes for the participants who died from nonvascular causes without a preceding primary-outcome event were set to missing. Missing outcome data were imputed with the use of multivariate multiple imputation by chained equations for 50 imputed data sets on the basis of assignment and stratification factors."
      },
      {
        "id": "C11",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Results section, Participants and Treatment, and Figure 1 (PDF p.5)",
        "quote": "Treatment was started according to the protocol in 949 participants in the early-treatment group and 935 participants in the later-treatment group. ... 8 Did not start treatment ... 49 Had treatment started outside planned window ... 16 Did not start treatment ... 56 Had treatment started outside planned window"
      },
      {
        "id": "C13",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Methods section, Participants (PDF p.2)",
        "quote": "Participants were eligible if they had had an ischemic stroke that had occurred within the time frames described below in the Trial Treatment section and if they had permanent, persistent, or paroxysmal nonvalvular atrial fibrillation or atrial fibrillation diagnosed during hospitalization for the stroke."
      },
      {
        "id": "C14",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Methods section, Trial Treatment (PDF p.3)",
        "quote": "A deterministic minimization method16 was used with the following stratification factors: age (<70 years or ≥70 years), infarct size (minor, moderate, or major), National Institutes of Health Stroke Scale (NIHSS) score (<10 or ≥10; range, 0 to 44, with higher scores indicating greater neurologic deficits), and trial site."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Results section, Primary Outcome (PDF p.5)",
        "quote": "Primary-outcome data were available for 1975 of 2013 participants (98%). A primary-outcome event occurred in 29 participants (2.9%) in the early-treatment group and in 41 participants (4.1%) in the later-treatment group."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Results section, Primary Outcome (PDF p.6)",
        "quote": "odds ratio for a primary-outcome event in the early-treatment group as compared with the latertreatment group was 0.70 (95% confidence interval [CI], 0.44 to 1.14), and the derived risk difference was −1.18 percentage points (95% ... CI, −2.84 to 0.47) (Fig. 2). Death from non— vascular causes before 30 days occurred in 13 participants in the early-treatment group and in 11 participants in the later-treatment group."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Table 2, primary outcome and footnote (PDF p.8)",
        "quote": "Primary outcome: composite outcome 29/1006 (2.9)† 41/1007 (4.1)† 0.70 (0.44 to 1.14)‡ ... † For the estimation of the primary outcome, data on 22 participants in the early-treatment group and 16 participants in the later-treatment group were imputed. ... ‡ The between-group risk difference for the primary outcome was −1.18 percentage points (−2.84 to 0.47)."
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Table 2, secondary outcomes at 30 days (PDF p.8)",
        "quote": "Major extracranial bleeding 3/984 (0.3) 5/991 (0.5) 0.63 (0.15 to 2.38) ... Symptomatic intracranial hemorrhage 2/984 (0.2) 2/991 (0.2) 1.02 (0.16 to 6.59) ... Recurrent ischemic stroke 14/984 (1.4) 25/991 (2.5) 0.57 (0.29 to 1.07) ... Systemic embolism 4/984 (0.4) 9/991 (0.9) 0.48 (0.14 to 1.42) ... Vascular death 11/984 (1.1) 10/991 (1.0) 1.12 (0.47 to 2.65) ... Nonmajor bleeding 30/984 (3.0) 27/991 (2.7) 1.13 (0.67 to 1.93) ... Modified Rankin scale score ≤2§ 624/997 (62.6) 626/1000 (62.6) 0.93 (0.79 to 1.09)"
      },
      {
        "id": "E5",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Table 2, secondary outcomes at 90 days (PDF p.8)",
        "quote": "Major extracranial bleeding 3/968 (0.3) 8/965 (0.8) 0.40 (0.10 to 1.31) ... Symptomatic intracranial hemorrhage 2/968 (0.2) 2/965 (0.2) 1.00 (0.15 to 6.45) ... Recurrent ischemic stroke 18/968 (1.9) 30/965 (3.1) 0.60 (0.33 to 1.06) ... Systemic embolism 4/968 (0.4) 10/965 (1.0) 0.42 (0.12 to 1.21) ... Vascular death 17/968 (1.8) 16/965 (1.7) 1.04 (0.52 to 2.08) ... Death from any cause¶ 45/994 (4.5) 48/995 (4.8) 0.93 (0.61 to 1.43) ... Nonmajor bleeding 39/968 (4.0) 41/965 (4.2) 0.94 (0.59 to 1.47) ... Modified Rankin scale score ≤2§ 659/989 (66.6) 654/994 (65.8) 0.93 (0.79 to 1.09) ... Any serious adverse event‖ 132/947 (13.9) 157/993 (15.8)"
      },
      {
        "id": "E6",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Table 2, footnotes (PDF p.8)",
        "quote": "The widths of the 95% confidence intervals (CIs) were not adjusted for multiple comparisons and should therefore not be used for inference about treatment effects. ... § The modified Rankin scale was analyzed with the use of ordinal logistic regression, and the incidences and percentages shown are the values of 2 or less. ... ¶ One death occurred at day 99 after randomization; therefore, it is not counted in the secondary outcomes. ... ‖ An odds ratio was not provided for this outcome because it was not calculated with the same methods used to calculate the other outcomes."
      },
      {
        "id": "E7",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Figure 2A, outcome within 30 days, adjusted risk differences (PDF p.7)",
        "quote": "Outcome within 30 Days (N=984) (N=991) (95% CI) ... Major extracranial bleeding 3 (0.3) 5 (0.5) −0.25 (−0.90 to 0.41) ... Symptomatic intracranial hemorrhage 2 (0.2) 2 (0.2) 0.01 (−0.52 to 0.53) ... Recurrent ischemic stroke 14 (1.4) 25 (2.5) −1.14 (−2.41 to 0.13) ... Systemic embolism 4 (0.4) 9 (0.9) −0.55 (−1.34 to 0.23) ... Death from vascular cause 11 (1.1) 10 (1.0) 0.13 (−0.84 to 1.09)"
      },
      {
        "id": "E8",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Figure 2B, outcome within 90 days, adjusted risk differences (PDF p.7)",
        "quote": "Outcome within 90 Days (N=968) (N=965) ... Primary-outcome event 36 (3.7) 54 (5.6) −1.92 (−3.82 to −0.02) ... Major extracranial bleeding 3 (0.3) 8 (0.8) −0.61 (−1.37 to 0.14) ... Symptomatic intracranial hemorrhage 2 (0.2) 2 (0.2) 0.00 (−0.54 to 0.53) ... Recurrent ischemic stroke 18 (1.9) 30 (3.1) −1.29 (−2.72 to 0.13) ... Systemic embolism 4 (0.4) 10 (1.0) −0.70 (−1.53 to 0.13) ... Death from vascular cause 17 (1.8) 16 (1.7) 0.07 (−1.13 to 1.27)"
      },
      {
        "id": "E9",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Results section, Secondary Outcomes (PDF p.7)",
        "quote": "The incidence of a composite-outcome event (recurrent ischemic stroke, systemic embolism, major extracranial bleeding, symptomatic intracranial hemorrhage, or vascular death) at 90 days was 3.7% in the early-treatment group and ... 5.6% in the later-treatment treatment group (odds ratio, 0.65; 95% CI, 0.42 to 0.99); this was not prespecified as a secondary outcome, so these results should be considered exploratory."
      },
      {
        "id": "E12",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Abstract, Conclusions (PDF p.1)",
        "quote": "the incidence of recurrent ischemic stroke, systemic embolism, major extracranial bleeding, symptomatic intracranial hemorrhage, or vascular death at 30 days was estimated to range from 2.8 percentage points lower to 0.5 percentage points higher (based on the 95% confidence interval) with early than with later use of DOACs."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Results section, Sensitivity, Per-Protocol, and Subgroup Analyses (PDF p.8)",
        "quote": "No apparent heterogeneity of effects across prespecified subgroups with the use of treatment-by-covariate terms was observed, but the trial was not powered to analyze subgroups"
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Results section, Sensitivity, Per-Protocol, and Subgroup Analyses (PDF p.8)",
        "quote": "The sensitivity analyses of the primary outcome under several assumptions and with the use of different statistical models showed results that were similar to those of the primary analysis (Table S7). Results for the primary and secondary outcomes in the per-protocol population were similar to those in the main analysis (Table S9)."
      },
      {
        "id": "S3",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Methods section, Statistical Analysis (PDF p.4)",
        "quote": "For the primary outcome only, subgroup analyses were performed for the stratification factors by introducing an interaction term with the treatment."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Funding statement (PDF p.10)",
        "quote": "Supported by grants from the Swiss National Science Foundation (32003B_197009; 32003B_169975), the Swiss Heart Foundation, the Stroke Association in the United Kingdom (2017/02), and the Intramural Research Fund (20-4-5) for Cardiovascular Diseases of the National Cerebral and Cardiovascular Center, Japan."
      },
      {
        "id": "F2",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Methods section, Trial Design and Oversight (PDF p.2)",
        "quote": "The funding bodies had no role in the trial design; the collection, monitoring, analysis, or interpretation of the data; or the writing of the manuscript. There was no industry involvement in the trial."
      },
      {
        "id": "F3",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Abstract, Conclusions (PDF p.1)",
        "quote": "ELAN ClinicalTrials.gov number, NCT03148457."
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Discussion section, limitations (PDF p.9)",
        "quote": "The limitations of our trial are the exclusion of persons who were already receiving therapeutic anticoagulation at baseline and the low median NIHSS score at randomization. The trial also has limited statistical power to explore subgroups, and therefore no conclusions can be drawn from these results."
      },
      {
        "id": "LM2",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Discussion section, limitations (PDF p.10)",
        "quote": "The trial population was predominantly from European centers, which have a high proportion of White participants. Extrapolation of the results to other populations may not be possible. We did not centrally adjudicate the classification of stroke severity."
      },
      {
        "id": "LM3",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Discussion section, limitations (PDF p.10)",
        "quote": "persons with parenchymal hemorrhage type 1 or 2 in the Heidelberg classification (hemorrhagic transformation within or within and beyond the region of the infarct) at the time of randomization were not included in this trial, so we cannot comment on the safety of early anticoagulation in this group."
      },
      {
        "id": "LM4",
        "doc": "main",
        "locus": "Main (author accepted version, University of Glasgow repository; N Engl J Med 2023;388:2411-2421), Abstract, Methods (PDF p.1)",
        "quote": "Assessors were unaware of the trial-group assignments."
      }
    ]
  },
  "epidaurus": {
    "detail": {
      "baseline": [
        {
          "label": "Randomized and setting",
          "value": "602 patients were enrolled at 37 medical centers in Germany and Austria between December 2021 and September 2025, after 3,337 patients were assessed for eligibility. 302 were randomized to the experimental group and 300 to the control group. The trial was terminated early in September 2025.",
          "src": [
            "B1",
            "B2",
            "C6"
          ]
        },
        {
          "label": "Age and sex",
          "value": "Median age 78 years (lower and upper quartiles, 69-83). 154 patients (26%) were female: 87/302 (28.8%) in the experimental group and 67/300 (22.3%) in the control group.",
          "src": [
            "B3",
            "B4"
          ]
        },
        {
          "label": "Stroke and bleeding risk scores",
          "value": "Median CHA2DS2-VA score 4 (quartiles 3-4); median HAS-BLED score 3 (quartiles 3-3).",
          "src": [
            "B3"
          ]
        },
        {
          "label": "Index myocardial infarction",
          "value": "STEMI in 119/601 (19.8%) and NSTEMI in 482/601 (80.2%); STEMI 19.6% vs 20.0% (experimental vs control).",
          "src": [
            "B4"
          ]
        },
        {
          "label": "History and atrial fibrillation",
          "value": "Previous stroke 32/602 (5.3%): 3.6% vs 7.0%. Newly diagnosed AF 158/589 (26.8%); paroxysmal AF 267/589 (45.3%). Chronic renal failure 152/602 (25.2%); diabetes 203/602 (33.7%).",
          "src": [
            "B5"
          ]
        },
        {
          "label": "Antithrombotic drugs on admission",
          "value": "Oral anticoagulant on admission 365/598 (61.0%); P2Y12 inhibitor 80/598 (13.4%); aspirin 130/596 (21.8%).",
          "src": [
            "B6"
          ]
        },
        {
          "label": "Treatment at day 7",
          "value": "Among patients with available medication data, 96.2% of the experimental group were receiving a potent P2Y12 inhibitor and 99.3% of the control group were receiving clopidogrel. In the experimental group, prasugrel was recorded in 158/288 (54.9%) and ticagrelor in 119/288 (41.3%). Oral anticoagulation was paused or discontinued in 17 experimental and 6 control patients.",
          "src": [
            "B7",
            "B8"
          ]
        },
        {
          "label": "DOAC at day 7",
          "value": "Overall: apixaban 418/579 (72.2%), edoxaban 72/579 (12.4%), rivaroxaban 63/579 (10.9%), dabigatran 4/579 (0.7%). The table prints oral anticoagulation paused in 23/578 (4.0%) overall, but the arm denominators 288 and 291 sum to 579.",
          "src": [
            "B8"
          ]
        },
        {
          "label": "Switch back to clopidogrel and analysis sets",
          "value": "Experimental-group patients were planned to switch from prasugrel or ticagrelor to clopidogrel between days 27 and 33. Of the 277 experimental patients who reached day 34, 260 (93.9%) had been switched. Protocol deviations: 24 vs 2. The per-protocol set had 576 patients (278 vs 298).",
          "src": [
            "B9",
            "B10"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "Primary endpoints at 6 weeks: win-loss ratios",
          "arms": [
            "Experimental wins (potent P2Y12 inhibitor strategy)",
            "Control wins (losses of the experimental group)",
            "Ties"
          ],
          "unit": "pairwise comparisons",
          "comparisons": [
            "Win-loss ratio (95% CI)"
          ],
          "rows": [
            {
              "label": "Primary efficacy: death, stent thrombosis, myocardial infarction, ischemic stroke, systemic thromboembolism, urgent revascularization (intention-to-treat; 90,600 pairs)",
              "values": [
                "5,556",
                "4,673",
                "80,371"
              ],
              "effects": [
                "1.19 (0.61-2.32); P = 0.610"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Primary safety: death, BARC 3c, 3b, 3a and 2 bleeding (modified intention-to-treat, per-protocol set; 82,844 pairs)",
              "values": [
                "6,214",
                "9,477",
                "67,153"
              ],
              "effects": [
                "0.66 (0.39-1.11); P-superiority for the control group = 0.115; P for non-inferiority = 0.713"
              ],
              "src": [
                "E2"
              ]
            }
          ],
          "note": "Each patient in one group was compared with each patient in the other group. The win-loss ratio is experimental wins divided by experimental losses, so a value above 1 favors the experimental group and a value below 1 favors the control group, for both endpoints. The efficacy test was for superiority; because it was not met, the safety, secondary, subgroup and sensitivity analyses are interpreted descriptively and exploratively. The safety non-inferiority test used a one-sided alpha of 0.025 and a margin of 30% (lower 97.5% CI limit of at least 0.77). No episodes of systemic thromboembolism and no BARC 3c bleeding were noted in either group.",
          "noteSrc": [
            "E3",
            "E4",
            "C10",
            "C11",
            "E13"
          ]
        },
        {
          "title": "Secondary time-to-event endpoints (exploratory; no adjustment for multiple comparisons)",
          "arms": [
            "Experimental: potent P2Y12 inhibitor (events / N, event rate %)",
            "Control: clopidogrel with in-hospital aspirin (events / N, event rate %)"
          ],
          "unit": "patients, Kaplan-Meier event rate %",
          "comparisons": [
            "Hazard ratio (95% CI); P value"
          ],
          "rows": [
            {
              "label": "6 weeks, efficacy composite including urgent revascularization (intention-to-treat)",
              "values": [
                "16 / 302, 5.4",
                "19 / 300, 6.5"
              ],
              "effects": [
                "0.85 (0.44-1.66); P = 0.639"
              ],
              "src": [
                "E6",
                "E10"
              ]
            },
            {
              "label": "6 weeks, death",
              "values": [
                "9 / 302, 3.1",
                "9 / 300, 3.1"
              ],
              "effects": [
                "1.01 (0.40-2.54); P = 0.983"
              ],
              "src": [
                "E6",
                "E10"
              ]
            },
            {
              "label": "6 weeks, stent thrombosis",
              "values": [
                "2 / 302, 0.7",
                "2 / 300, 0.7"
              ],
              "effects": [
                "1.01 (0.14-7.14); P = 0.995"
              ],
              "src": [
                "E6",
                "E10"
              ]
            },
            {
              "label": "6 weeks, myocardial infarction",
              "values": [
                "5 / 302, 1.7",
                "7 / 300, 2.4"
              ],
              "effects": [
                "0.72 (0.23-2.27); P = 0.575"
              ],
              "src": [
                "E6",
                "E10"
              ]
            },
            {
              "label": "6 weeks, ischemic stroke",
              "values": [
                "4 / 302, 1.4",
                "1 / 300, 0.3"
              ],
              "effects": [
                "4.03 (0.45-36.05); P = 0.213"
              ],
              "src": [
                "E6",
                "E10"
              ]
            },
            {
              "label": "6 weeks, urgent revascularization",
              "values": [
                "4 / 302, 1.4",
                "6 / 300, 2.1"
              ],
              "effects": [
                "0.67 (0.19-2.39); P = 0.542"
              ],
              "src": [
                "E6",
                "E10"
              ]
            },
            {
              "label": "6 weeks, death or BARC bleeding 2 or higher (modified intention-to-treat)",
              "values": [
                "34 / 278, 12.3",
                "24 / 298, 8.2"
              ],
              "effects": [
                "1.58 (0.93-2.66); P = 0.088"
              ],
              "src": [
                "E8",
                "E11"
              ]
            },
            {
              "label": "6 weeks, BARC bleeding 3 or higher",
              "values": [
                "13 / 278, 4.8",
                "4 / 298, 1.4"
              ],
              "effects": [
                "3.54 (1.15-10.85); P = 0.027"
              ],
              "src": [
                "E8",
                "E11"
              ]
            },
            {
              "label": "6 weeks, BARC bleeding 2 or higher",
              "values": [
                "27 / 278, 9.9",
                "16 / 298, 5.5"
              ],
              "effects": [
                "1.87 (1.01-3.47); P = 0.048"
              ],
              "src": [
                "E8",
                "E11"
              ]
            },
            {
              "label": "6 weeks, any bleeding (BARC 1 or higher)",
              "values": [
                "45 / 278, 16.5",
                "31 / 298, 11.7"
              ],
              "effects": [
                "1.65 (1.04-2.60); P = 0.033"
              ],
              "src": [
                "E8",
                "E11"
              ]
            },
            {
              "label": "6 months, efficacy composite including urgent revascularization (intention-to-treat)",
              "values": [
                "39 / 302, 14.2",
                "35 / 300, 14.1"
              ],
              "effects": [
                "1.14 (0.72-1.80); P = 0.570"
              ],
              "src": [
                "E7",
                "E12"
              ]
            },
            {
              "label": "6 months, ischemic stroke",
              "values": [
                "6 / 302",
                "1 / 300"
              ],
              "effects": [
                "6.09 (0.73-50.62); P = 0.094"
              ],
              "src": [
                "E7"
              ]
            },
            {
              "label": "6 months, death or BARC bleeding 2 or higher",
              "values": [
                "58 / 278, 21.7",
                "51 / 298, 18.4"
              ],
              "effects": [
                "1.29 (0.89-1.89); P = 0.181"
              ],
              "src": [
                "E9",
                "E11"
              ]
            },
            {
              "label": "6 months, BARC bleeding 3 or higher",
              "values": [
                "22 / 278, 8.6",
                "15 / 298, 6.5"
              ],
              "effects": [
                "1.61 (0.84-3.11); P = 0.152"
              ],
              "src": [
                "E9",
                "E11"
              ]
            },
            {
              "label": "6 months, BARC bleeding 2 or higher",
              "values": [
                "43 / 278, 16.5",
                "35 / 298, 13.6"
              ],
              "effects": [
                "1.37 (0.88-2.14); P = 0.164"
              ],
              "src": [
                "E9",
                "E11"
              ]
            }
          ],
          "note": "All secondary analyses are exploratory because the primary efficacy superiority test was not met. The paper reports no significant reduction in any ischemic endpoint and a nominally significant increase in BARC 3 or higher, 2 or higher and 1 or higher bleeding at 6 weeks. The bleeding difference was no longer statistically significant at 6 months, after the switch back to clopidogrel. Efficacy analyses used the full analysis set (302 vs 300); safety analyses used the modified intention-to-treat per-protocol set (278 vs 298). The paper prints 2.7 (0.2-3.2) as the 6-week experimental cardiovascular death rate for 5 of 302 patients in Extended Data Table 4, while the myocardial infarction row with the same 5 of 302 prints 1.7 (0.2-3.2); cardiovascular death is therefore not shown here. Extended Data Table 5 prints P = 0.164 for BARC bleeding 2 or higher at 6 months, while Figs. 3d and 4 print P = 0.169; the table value is shown.",
          "noteSrc": [
            "E4",
            "E5",
            "E12",
            "C10",
            "E14",
            "E6",
            "B10",
            "E10",
            "E9",
            "E15"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Sex (exploratory)",
          "value": "A nominally significant interaction between sex and treatment was reported for ischemic events. Among 87 women treated with prasugrel or ticagrelor, no ischemic events were recorded at 6 weeks; among 67 women treated with clopidogrel and in-hospital aspirin, six were noted. Figure 5 shows HR 0.06 (0.01-0.51) for women and 1.29 (0.61-2.80) for men, with P-interaction 0.005. The Discussion says these analyses revealed no decisive evidence on this interaction, and calls the finding hypothesis generating.",
          "src": [
            "S3",
            "S5",
            "S6"
          ]
        },
        {
          "label": "P2Y12 inhibitor at baseline (exploratory)",
          "value": "Pre-existing P2Y12 inhibitor treatment was associated with a nominally significant increase in bleeding among patients randomized to intensified P2Y12 inhibition: BARC 2 or higher bleeding in 8 of 30 experimental vs 1 of 46 control patients on a P2Y12 inhibitor at baseline, HR 14.54 (1.82-116.26), P-interaction 0.031. The paper states that six of these patients received a loading dose of ticagrelor (180 mg) or prasugrel (60 mg) during or shortly after PCI, without saying whether this refers to the 8 with bleeding or the 30.",
          "src": [
            "S4",
            "S5"
          ]
        },
        {
          "label": "Other subgroups",
          "value": "In all other subgroups, no significant interactions were noted for either efficacy or safety endpoints. Subgroup analyses were exploratory and not adjusted for multiple comparisons.",
          "src": [
            "S4",
            "E4"
          ]
        },
        {
          "label": "Sensitivity analyses",
          "value": "In the explorative as-treated analysis, the safety win-loss ratio was 0.59 (0.35-0.99), P = 0.047. A conditional power analysis emulating the originally planned sample size showed no significant reduction in ischemic events but a nominally significant increase in all bleeding complications; in its landmark analysis between week 6 and month 6, ischemic complications were HR 1.49 (1.08-2.07), P = 0.018.",
          "src": [
            "S1",
            "S2"
          ]
        }
      ],
      "dosing": [
        {
          "label": "Experimental strategy in the trial",
          "text": "DOAC plus prasugrel or ticagrelor for 4 weeks, followed by DOAC plus clopidogrel. The choice of prasugrel or ticagrelor and the prasugrel dose (5 mg versus 10 mg) were at the discretion of the treating physician; the paper does not report which prasugrel dose patients received.",
          "src": [
            "D1"
          ]
        },
        {
          "label": "Control strategy in the trial",
          "text": "DOAC plus clopidogrel and aspirin. The default duration of aspirin was in-hospital and up to 1 week; treating physicians were allowed to extend aspirin for up to 4 weeks in patients with high ischemic risk. At day 7, aspirin was recorded in 56/291 (19.2%) of control patients with medication data.",
          "src": [
            "D1",
            "D2",
            "B8"
          ]
        },
        {
          "label": "DOAC selection and switching",
          "text": "Only factor Xa inhibitors (edoxaban, apixaban and rivaroxaban) were allowed, and the DOAC was chosen by the treating physician. Patients on dabigatran or a vitamin K antagonist could participate if their anticoagulant was switched to a factor Xa inhibitor. Loading when switching between P2Y12 inhibitors was at the physician's discretion; the protocol's Steering Committee guidance was 180 mg ticagrelor when switching from clopidogrel to ticagrelor and 600 mg clopidogrel when switching from ticagrelor to clopidogrel, and no loading for switches between clopidogrel and prasugrel. The paper does not report the DOAC doses used.",
          "src": [
            "D3",
            "D1",
            "D4"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Design",
          "value": "Prospective, investigator-initiated, parallel-group, open-label, randomized controlled trial at 37 tertiary sites. Components of both primary endpoints were adjudicated in a blinded manner by an independent committee of three cardiologists.",
          "src": [
            "C1",
            "C4"
          ]
        },
        {
          "label": "Eligibility",
          "value": "Age 18 years or older with an indication for oral anticoagulation because of AF, and successful PCI no more than 5 days before randomization for biomarker-positive STEMI or NSTEMI. Exclusions included eGFR below 15 ml/min/1.73 m2, Child-Pugh class C liver disease, an indication for a vitamin K antagonist, severe mitral stenosis, a mechanical heart valve, and contraindications to the study antiplatelet drugs.",
          "src": [
            "C2",
            "C3"
          ]
        },
        {
          "label": "Early termination",
          "value": "The trial, planned to be completed by the end of 2027, was terminated early in September 2025 after a Data and Safety Monitoring Board advice at its third regular meeting. No formal interim analyses were planned, and the prespecified mortality stopping criterion had not been met. The advice was based on the totality of accumulating data, including a low likelihood of superiority of the experimental intervention and safety signals of more deaths, ischemic strokes and bleeding events in the experimental group.",
          "src": [
            "C6"
          ]
        },
        {
          "label": "Sample size and protocol revisions",
          "value": "The trial was initially planned for 2,334 patients. Protocol version 8 (5 January 2025) changed the analysis to the win-loss ratio, added urgent revascularization to the efficacy endpoint and death to the safety endpoint, and reduced the sample size to 1,474. The window from PCI to randomization was extended from 24 hours to 5 days in 2024.",
          "src": [
            "C9",
            "C8",
            "C7"
          ]
        },
        {
          "label": "Analysis populations and follow-up",
          "value": "Efficacy endpoints were analyzed in the full analysis set by intention-to-treat; safety endpoints in the modified intention-to-treat per-protocol set. Visits were at discharge, at 42 +/- 7 days (primary endpoint) and at 180 +/- 10 days (secondary endpoints).",
          "src": [
            "C10",
            "C5"
          ]
        }
      ],
      "funding": {
        "text": "Funded by Daiichi Sankyo Europe and the Ludwig Maximilians University Hospital Munich. The paper states that Daiichi Sankyo Europe did not participate in trial design, data collection, data analysis or the decision to submit the manuscript, and that there were no agreements between the investigators and the company. ClinicalTrials.gov NCT04981041.",
        "src": [
          "F1",
          "F2"
        ]
      },
      "limitations": [
        {
          "text": "The authors note that the trial was terminated after enrollment of 602 of 1,474 patients on a monitoring board advice because of safety concerns, and that a larger trial might have detected a reduction in ischemic events.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "The authors note that because the primary endpoint was not met in the hierarchical win-loss analysis, all subsequent analyses are exploratory, and that standalone bleeding complications were secondary endpoints to be interpreted as supportive rather than confirmatory.",
          "src": [
            "LM2"
          ]
        },
        {
          "text": "The authors note that the choice of potent P2Y12 inhibitor, of factor Xa inhibitor and of loading at switching was at the treating physician's discretion, so results apply to a treatment strategy and not to specific drug combinations.",
          "src": [
            "LM3"
          ]
        },
        {
          "text": "The authors note that all patients had peri-interventional aspirin loading, and that protocol deviations and crossovers differed between groups, which may have introduced bias in the modified intention-to-treat safety analysis.",
          "src": [
            "LM4"
          ]
        },
        {
          "text": "The authors note that only 18% of screened patients met the inclusion criteria and agreed to participate, which limits generalizability.",
          "src": [
            "LM5"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "B1",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Results section, Study population (PDF p.2)",
        "quote": "Between December 2021 and September 2025, 3,337 patients were assessed for eligibility at 37 medical centers in Germany and Austria, and 602 patients were enrolled in the trial."
      },
      {
        "id": "B2",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Results section, Study population (PDF p.2)",
        "quote": "Of the 602 patients included in the trial (full analysis set (FAS)) at the time of trial termination, 302 were randomized to the experimental group and 300 were randomized to the control group."
      },
      {
        "id": "B3",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Results section, Study population (PDF p.2)",
        "quote": "The median age was 78 (lower−upper quartile (Q1−Q3) 69−83) years, and 154 (26%) patients were female. The median CHA2DS2-VA score ... was 4 (Q1−Q3 3−4). The median HAS-BLED score ... was 3 (Q1−Q3 3−3)."
      },
      {
        "id": "B4",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Table 1 (PDF p.4)",
        "quote": "Female sex, N/total N (%) 87/302 (28.8%) 67/300 (22.3%) 154/602 (25.6%) ... STEMI 59/301 (19.6%) 60/300 (20.0%) 119/601 (19.8%) ... NSTEMI 242/301 (80.4%) 240/300 (80.0%) 482/601 (80.2%)"
      },
      {
        "id": "B5",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Table 1 (PDF p.4)",
        "quote": "Previous stroke, N/total N (%) 11/302 (3.6%) 21/300 (7.0%) 32/602 (5.3%) ... New diagnosis 79 /294 (26.9%) 79/295 (26.8%) 158/589 (26.8%) ... Paroxysmal 135/294 (45.9%) 132/295 (44.7%) 267/589 (45.3%) ... Chronic renal failure, N/total N (%) 71/302 (23.5%) 81/300 (27.0%) 152/602 (25.2%) ... Diabetes mellitus, N/total N (%) 108/302 (35.8%) 95/300 (31.7%) 203/602 (33.7%)"
      },
      {
        "id": "B6",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Table 1 (continued) (PDF p.5)",
        "quote": "P2Y12 inhibitors on admission 34/301 (11.3%) 46/297 (15.5%) 80/598 (13.4%) ... OAC on admission 181/300 (60.3%) 184/298 (61.7%) 365/598 (61.0%) ... ASA on admission 59/299 (19.7%) 71/297 (23.9%) 130/596 (21.8%)"
      },
      {
        "id": "B7",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Results section, Study population (PDF p.2)",
        "quote": "Among patients with available medication data, 96.2% of patients in the experimental group were receiving a potent P2Y12 inhibitor, whereas 99.3% of patients in the control group were receiving clopidogrel. Oral anticoagulation was paused or discontinued in 17 patients in the experimental group and in six patients in the control group; individual reasons are provided in Extended Data Table 2."
      },
      {
        "id": "B8",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Extended Data Table 1, Medication on day 7 after randomization (PDF p.15)",
        "quote": "ASA 7 / 288 (2.4%) 56 / 291 (19.2%) 63 / 579 (10.9%) ... Prasugrel, N/total N (%) 158 / 288 (54.9%) ... Ticagrelor, N/total N (%) 119 / 288 (41.3%) ... Apixaban, N/total N (%) 199 / 288 (69.1%) 217 / 291 (74.6%) 418 / 579 (72.2%) ... Edoxaban, N/total N (%) 43 / 288 (15.0%) 29 / 291 (9.9%) 72 / 579 (12.4%) ... Rivaroxaban, N/total N (%) 28 / 288 (9.8%) 35 / 291 (12.0%) 63 / 579 (10.9%) ... Dabigatran, N/total N (%) 1 / 288 (0.3%) 3 / 291 (1.0%) 4 / 579 (0.7%) ... OAC paused 17 / 288 (5.9%) 6 / 291 (2.1%) 23 / 578 (4.0%)"
      },
      {
        "id": "B9",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Results section, Study population (PDF p.2)",
        "quote": "According to the protocol, patients randomized to the experimental strategy were planned to transition from prasugrel or ticagrelor to clopidogrel between days 27 and 33 after randomization. Of the 277 patients in the experimental group who reached day 34, 260 (93.9%) had been successfully switched to clopidogrel according to the study protocol."
      },
      {
        "id": "B10",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Results section, Study population (PDF p.2)",
        "quote": "The rate of protocol deviations (24 versus 2) was higher in the experimental group than in the control group. The per-protocol set (PPS) consisted of 576 patients, including 278 in the experimental group and 298 in the control group (Fig. 1)."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Results section, Primary outcomes (PDF p.2)",
        "quote": "Based on a total of 90,600 (302 × 300) paired comparisons between both groups, 5,556 wins occurred in the experimental group and 4,673 wins occurred in the control group (losses), leaving a total of 80,371 ties. The win−loss ratio (WLR) 6 weeks after randomization for the primary efficacy endpoint, defined as the hierarchic composite of death, stent thrombosis, myocardial infarction, ischemic stroke, systemic thromboembolism and urgent revascularization, was 1.19 (95% confidence interval (CI): 0.61−2.32, P = 0.610; Fig. 2)."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Results section, Primary outcomes (PDF p.2)",
        "quote": "For the primary safety endpoint 6 weeks after randomization, defined as the hierarchic composite of death and Bleeding Academic Research Consortium (BARC) 3c, BARC 3b, BARC 3a and BARC 2 bleeding, there have been 82,844 (278 × 298) paired comparisons, resulting in 6,214 wins, 9,477 losses and 67,153 ties. This corresponds to a WLR of 0.66 (95% CI: 0.39−1.11, P-superiority for the control group = 0.115, P for non-inferiority = 0.713; Fig. 2)."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, WLR approach (PDF p.13)",
        "quote": "The WLR was calculated as the total number of wins for the experimental group divided by the total number of losses for the experimental group24. Thus, a WLR greater than 1 favored the experimental group, whereas a value less than 1 favored the control group. This direction applied to both the efficacy and safety endpoints, because all endpoint components represented unfavorable clinical events."
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Statistical analysis (PDF p.13)",
        "quote": "A hierarchical testing was applied to test the superiority of the experimental treatment compared to the control treatment with respect to the efficacy endpoint and the non-inferiority with respect to the safety endpoint. Because the primary efficacy superiority test was the first step in the testing hierarchy, all subsequent safety, secondary, subgroup, landmark and sensitivity analyses are interpreted descriptively and exploratively unless the first step is met."
      },
      {
        "id": "E5",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Results section, Secondary outcomes (PDF p.2)",
        "quote": "Treatment with DOACs and potent P2Y12 inhibitors was not associated with a significant reduction in any ischemic endpoint. It led to a nominal significant increase in all groups of BARC ≥ 3, BARC ≥ 2 and BARC ≥ 1 bleeding complications 6 weeks after randomization"
      },
      {
        "id": "E6",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Extended Data Table 4, efficacy endpoints at 6 weeks (PDF p.18)",
        "quote": "Death, ST, MI, Ischemic Stroke, Systemic 16 / 302 19 / 300 - 1.1 (−4.7–2.2) 0.85 (0.44–1.66) 0.639 ... Death, ST, MI, Ischemic Stroke, Systemic 15 / 302 16 / 300 - 0.4 (−3.9–3.2) 0.95 (0.47–1.92) 0.885 ... Death 9 / 302 9 / 300 0.0 (−2.9–2.7) 1.01 (0.40–2.54) 0.983 ... Stent thrombosis 2 / 302 2 / 300 (0.7 (0.0–1.6) 0.0 (−1.3–1.3) 1.01 (0.14–7.14) 0.995 ... Myocardial infarction 5 / 302 7 / 300 −0.7 (−3.0–1.6) 0.72 (0.23–2.27) 0.575 ... Ischemic stroke 4 / 302 1 / 300 0.3 (0.0–1.0) 1.0 (−0.3–2.7) 4.03 (0.45–36.05) 0.213 ... Urgent revascularization 4 / 302 6 / 300 −0.7 (−3.2–1.6) 0.67 (0.19–2.39) 0.542"
      },
      {
        "id": "E7",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Extended Data Table 4, efficacy endpoints at 6 months (PDF p.18)",
        "quote": "Death, ST, MI, Ischemic Stroke, Systemic 39 / 302 35 / 300 0.4 (−7.2–7.0) 1.14 (0.72–1.80) 0.570 ... Death 21 / 302 20 / 300 −1.4 (−7.7–4.1) 1.07 (0.58–1.98) 0.817 ... Ischemic stroke 6 / 302 1 / 300 1.8 (0.1–3.7) 6.09 (0.73–50.62) 0.094 ... 14.2 (9.8–18.5) 14.1 (8.1 –19.6)"
      },
      {
        "id": "E8",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Extended Data Table 5, safety endpoints at 6 weeks (PDF p.19)",
        "quote": "Death, BARC bleeding ≥2 34 / 278 24 / 298 4.1 (−0.9–9.3) 1.58 (0.93–2.66) 0.088 ... BARC bleeding ≥ 3 13 / 278 4 / 298 3.4 (0.7–6.1) 3.54 (1.15–10.85) 0.027 ... BARC bleeding ≥ 2 27 / 278 16 / 298 4.3 (−0.1–8.9) 1.87 (1.01–3.47) 0.048 ... Any bleeding (BARC ≥ 1) 45 / 278 31 / 298 5.6 (0.1–11.6) 1.65 (1.04–2.60) 0.033"
      },
      {
        "id": "E9",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Extended Data Table 5, safety endpoints at 6 months (PDF p.19)",
        "quote": "Death, BARC bleeding ≥2 58 / 278 51 / 298 3.2 (−4.0–10.3) 1.29 (0.89–1.89) 0.181 ... BARC bleeding ≥ 3 22 / 278 15 / 298 2.1 (−3.4–7.0) 1.61 (0.84–3.11) 0.152 ... BARC bleeding ≥ 2 43 / 278 35 / 298 2.7 (−3.8–9.3) 1.37 (0.88–2.14) 0.164 ... Any bleeding (BARC ≥ 1) 63 / 278 53 / 298 4.1 (−3.4–11.6) 1.36 (0.94–1.95) 0.103"
      },
      {
        "id": "E10",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Extended Data Table 4, event rates at 6 weeks (PDF p.18)",
        "quote": "5.4 (2.8–8.0) 6.5 (3.6–9.2) ... 5.1 (2.5–7.6) 5.4 (2.8–8.0) ... 3.1 (1.1–5.0) 3.1 (1.1–5.0) ... 0.7 (0.0–1.6) ... 1.7 (0.2–3.2) 2.4 (0.6–4.2) ... 1.4 (0.0–2.7) ... 1.4 (0.0–2.7) 2.1 (0.4–3.7)"
      },
      {
        "id": "E11",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Extended Data Table 5, event rates (PDF p.19)",
        "quote": "12.3 (8.4–16.2) 8.2 (5.0–11.3) ... 4.8 (2.2–7.3) 1.4 (0.0–2.7) ... 9.9 (6.3–13.3) 5.5 (2.9–8.1) ... 16.5 (12.0–20.8) 11.7 (7.1 –14.2) ... 21.7 (16.6–26.6) 18.4(13.1–23.3) ... 8.6 (5.0–12.1) 6.5 (2.6–10.3) ... 16.5 (11.8–20.9) 13.6 (8.7 –18.2) ... 23.9 (18.5–29.0) 19.2(14.4–24.9)"
      },
      {
        "id": "E12",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Results section, Secondary outcomes (PDF p.3)",
        "quote": "The difference in bleeding events between the treatment groups gradually disappeared after switching from potent P2Y12 inhibitors back to clopidogrel and was no longer statistically significant 6 months after randomization (Figs. 3 and 4 and Extended Data Tables 4 and 5). A BARC bleeding event ≥2 was associated with a nominal significant increase in the incidence of subsequent ischemic complications, regardless of treatment allocation (hazard ratio (HR) 2.18, 95% CI 1.16−4.11, P = 0.016)."
      },
      {
        "id": "E13",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Figure 2 caption (PDF p.6)",
        "quote": "No episodes of systemic thromboembolism were noted in either group. ... No BARC 3c bleeding was noted in either group. BARC 3b bleeding was noted only in the experimental group and, therefore, appears only as losses."
      },
      {
        "id": "E14",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Extended Data Table 4, cardiovascular death at 6 weeks (PDF p.18)",
        "quote": "Cardiovascular Death 5 / 302 9 / 300 −1.4 (−3.9–1.1) 0.56 (0.19–1.67) 0.301 2.7 (0.2–3.2) 3.1 (1.1–5.0)"
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Results section, Sensitivity analyses (PDF p.3)",
        "quote": "In the explorative as-treated analysis, the safety WLR showed significantly higher safety complications in the experimental group (WLR = 0.59, 95% CI: 0.35–0.99, P = 0.047; Fig. 4d)."
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Results section, Sensitivity analyses (PDF p.3)",
        "quote": "Figure 4b illustrates a sensitivity analysis that emulates the conditional power of the trial at its originally planned sample size, based on the patients enrolled in the trial at the time of termination. In this conditional power analysis, no significant reduction was observed in ischemic events but a nominal significant increase in all bleeding complications. The conditional power analysis also revealed a potentially higher rate of ischemic complications in the experimental group than in the control group in a landmark analysis between week 6 and month 6 after randomization HR 1.49, 95% CI: 1.08−2.07, P = 0.018; Extended Data Fig. 1)."
      },
      {
        "id": "S3",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Results section, Subgroup analyses (PDF p.3)",
        "quote": "Exploratory predefined subgroup analyses of the efficacy endpoint revealed a nominal significant interaction between sex and the reduction in ischemic complications resulting from treatment with potent P2Y12 inhibitors (Fig. 5). Among the 87 females treated with prasugrel or ticagrelor, no ischemic events were recorded 6 weeks after randomization. Conversely, among the 67 females treated with clopidogrel and in-hospital aspirin, six ischemic events were noted."
      },
      {
        "id": "S4",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Results section, Subgroup analyses (PDF p.3)",
        "quote": "For the safety endpoints, pre-existing treatment with a P2Y12 inhibitor was associated with a nominal significant increased rate of bleeding complications among patients randomized to escalated P2Y12 inhibitors. Among the 30 patients receiving a P2Y12 inhibitor at baseline who were randomized to intensified P2Y12 inhibition, eight experienced BARC ≥ 2 bleeding. Notably, six of these patients received a loading dose of ticagrelor (180 mg) or prasugrel (60 mg) during or shortly after PCI. In all other subgroups, no significant interactions were noted for either efficacy or safety endpoints."
      },
      {
        "id": "S5",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Figure 5, subgroup analyses (PDF p.9)",
        "quote": "Male 16/215 13/233 1.29 (0.61–2.80) 0.505 0.005 ... Female 0/87 6/67 0.06 (0.01–0.51) 0.006 ... Yes 3/34 2/46 2.13 (0.36–12.75) 0.407 0.280 8/30 1/46 14.54 (1.82–116.26) 0.012 0.031"
      },
      {
        "id": "S6",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Discussion section (PDF p.5)",
        "quote": "Explorative subgroup analyses revealed no decisive evidence on the interaction between treatment with potent P2Y12 inhibitors and sex with respect to ischemic events despite a significant nominal P value."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Intervention (PDF p.12)",
        "quote": "Eligible patients were randomly assigned in a 1:1 ratio to receive DOAC and prasugrel or ticagrelor (experimental group) for 4 weeks followed by DOAC and clopidogrel or DOAC, clopidogrel and aspirin (control group). ... Therefore, the selection of prasugrel or ticagrelor in the experimental group, the dosage of prasugrel (5 mg versus 10 mg) and the selection of DOAC medication were at the discretion of the treating physician."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Intervention (PDF p.12)",
        "quote": "The default duration of aspirin therapy in the control arm was in-hospital and up to 1 week. However, the treating physicians were allowed to extend the therapy with aspirin in the control arm for a period of up to 4 weeks in patients with high ischemic risk."
      },
      {
        "id": "D3",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Intervention (PDF p.12)",
        "quote": "With respect to DOACs, only factor Xa inhibitors (edoxaban, apixaban and rivaroxaban) were allowed to be used in the trial. Patients on treatment with dabigatran or VKAs were permitted to participate, provided that their OAC was switched to a factor Xa inhibitor."
      },
      {
        "id": "D4",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Intervention (PDF p.12)",
        "quote": "The recommendation of the Steering Committee, which was documented in the study protocol and question-and-answer manual of the trial, was to load with 180 mg ticagrelor during switching from clopidogrel to ticagrelor and to load with 600 mg clopidogrel during switching from ticagrelor to clopidogrel. Switching between clopidogrel to prasugrel and vice versa was recommended to take place without concomitant loading."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Trial design and oversight (PDF p.12)",
        "quote": "EPIDAURUS was a prospective, investigator-initiated, parallel-group, open-label, randomized controlled trial conducted at 37 tertiary sites in Germany and Austria."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Participants (PDF p.12)",
        "quote": "Eligible patients were 18 years of age or older who had an indication for OAC because of AF. All patients underwent successful PCI no more than 5 days prior to randomization, because of a biomarker-positive myocardial infarction with (STEMI) or without (NSTEMI) ST elevation."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Participants (PDF p.12)",
        "quote": "Patients were excluded if they had chronic renal insufficiency with estimated glomerular filtration rate < 15 ml min−1 per 1.73 m2, had chronic liver disease Child−Pugh class C, had a history of both ischemic stroke/transient ischemic attack and intracranial bleeding, had an indication for OAC with VKA, had severe mitral stenosis, had an implanted mechanical heart valve, had a contraindication for clopidogrel or aspirin or had a contraindication for both prasugrel and ticagrelor."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Outcomes (PDF p.12)",
        "quote": "All components of both primary endpoints were adjudicated in a blinded manner by an independent Endpoint Adjudication Committee consisting of three experienced cardiologists."
      },
      {
        "id": "C5",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Follow-up (PDF p.12)",
        "quote": "The patients received a personal discharge visit and a personal or telephonic visit at 42 ± 7 days (primary endpoint) and at 180 ± 10 days (secondary endpoints)."
      },
      {
        "id": "C6",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Results section, Study population (PDF p.2)",
        "quote": "The trial, which was planned to be completed by the end of 2027, was terminated early in September 2025 after a recommendation by the independent Data and Safety Monitoring Board (DSMB) at its third regular meeting. No formal interim analyses were planned, and the prespecified mortality ... stopping criterion had not been met. The DSMB recommendation was based on the totality of the accumulating data, including a low likelihood of superiority of the experimental intervention and concordant safety signals characterized by greater numbers of deaths, ischemic strokes and bleeding events in the experimental group."
      },
      {
        "id": "C7",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Sample size calculation (PDF p.12)",
        "quote": "For the efficacy endpoint, we found that with a two-sided α of 0.05 and 6-week hazard rates and standard errors of hazard rates according to the values provided in Extended Data Table 7, the power would be 80.0%, if comparison of WLR would be performed on a total sample size of 615 per group."
      },
      {
        "id": "C11",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Sample size calculation (PDF p.13)",
        "quote": "0.77 (1/(1 + delta), with delta = 0.3) in favor of the alternative hypothesis, that the lower 97.5% CI is greater than or equal to 0.77."
      },
      {
        "id": "C8",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Sample size calculation (PDF p.13)",
        "quote": "Assuming an allocation ratio ncontrol/ninterventional = 1.0 and a 6% drop-out rate, the sample study of the study was calculated to be N = 1,474."
      },
      {
        "id": "C9",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Protocol revisions (PDF p.13)",
        "quote": "The EPIDAURUS trial was initially planned to include 2,334 patients. ... (1) the timeframe between successful PCI and randomization was extended from 24 h to 5 days (protocol version 6; 20 March 2024; a total of 337 patients were included at this time in the trial); (2) the primary efficacy endpoint was extended to include urgent revascularization (protocol version 8; 5 January 2025; a total of 487 patients were included at this time in the trial); (3) the primary safety endpoint was revised to include all-cause mortality and BARC bleeding categories 2, 3a, 3b and 3c (protocol version 8; 5 January 2025); and (4) the evaluation of the primary endpoints was revised to use the Finkelstein and Schoenfeld WLR (protocol version 8; 5 January 2025). Protocol version 8 reduced the required sample size from 2,334 to 1,474 patients."
      },
      {
        "id": "C10",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Statistical analysis (PDF p.13)",
        "quote": "According to the study protocol, we analyzed efficacy endpoints in the FAS according to the ITT principle. Safety endpoints were analyzed in the predefined mITT/PPS population, comprising randomized patients who received the assigned treatment strategy without major protocol deviations affecting safety analysis. Non-inferiority testing for the safety WLR was tested using a one-sided α of 0.025 and a non-inferiority margin of 30%."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Methods section, Trial design and oversight (PDF p.12)",
        "quote": "Daiichi Sankyo Europe and the Ludwig Maximilians University Hospital Munich funded the trial. Daiichi Sankyo Europe did not participate in the trial design, data collection or data analysis or in the decision to submit the manuscript for publication. There were no agreements between the investigators and Daiichi Sankyo Europe."
      },
      {
        "id": "F2",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Abstract (PDF p.1)",
        "quote": "ClinicalTrials.gov identifier: NCT04981041."
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Discussion section, limitations (PDF p.7)",
        "quote": "First, the trial was terminated after enrolment of 602 of 1,474 patients after a recommendation from the DSMB because of safety concerns. ... However, the possibility cannot be excluded that a larger trial might have detected a reduction in ischemic events."
      },
      {
        "id": "LM2",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Discussion section, limitations (PDF p.7)",
        "quote": "Second, because the trial was designed using a hierarchical WLR approach and the primary endpoint was not met, all subsequent analyses should be considered exploratory and interpreted with caution. Moreover, it is important to note that all standalone bleeding complications were secondary endpoints in this trial and should, therefore, be interpreted as supportive rather than confirmatory."
      },
      {
        "id": "LM3",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Discussion section, limitations (PDF p.7)",
        "quote": "Third, the selection of the escalated P2Y12 inhibitor (ticagrelor or prasugrel) and the factor Xa inhibitor (edoxaban, apixaban or rivaroxaban) and the decision to administer a loading dose at the time of switching between P2Y12 inhibitors were at the discretion of the treating physician. Consequently, the results can be interpreted only in the context of a treatment strategy trial, and no conclusions can be drawn about specific drug combinations."
      },
      {
        "id": "LM4",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Discussion section, limitations (PDF p.7)",
        "quote": "Fourth, all patients underwent peri-interventional loading with aspirin, which irreversibly inhibits cyclooxygenase for the lifespan of a thrombocyte. Therefore, it cannot be excluded that a different trial design, involving randomization before aspirin loading, could result in fewer bleeding events in the experimental group. Fifth, the primary safety analysis was performed using a modified ITT (mITT) approach in the PPS, as prespecified in the trial protocol and statistical analysis plan. Protocol deviations and crossovers occurred at different frequencies between the randomized treatment groups, which may have introduced bias."
      },
      {
        "id": "LM5",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Discussion section, limitations (PDF p.7)",
        "quote": "Sixth, only 18% of screened patients met the inclusion criteria and agreed to participate in the study, which limits the generalizability of the results."
      },
      {
        "id": "E15",
        "doc": "main",
        "locus": "Main (open-access publisher's PDF; Nat Med 2026;32:4036-4046), Figure 3d (PDF p.7)",
        "quote": "6 months: HR = 1.37 (0.88–2.14); P = 0.169"
      }
    ]
  },
  "option": {
    "detail": {
      "baseline": [
        {
          "label": "Randomized and setting",
          "value": "1600 patients were randomized at 106 sites in 10 countries between November 6, 2019, and June 28, 2021: 803 to left atrial appendage closure (device group) and 797 to anticoagulant therapy.",
          "src": [
            "B1",
            "B2"
          ]
        },
        {
          "label": "Age and sex",
          "value": "Mean age 69.6 years (SD 7.7): 69.7 vs 69.4 years (device vs anticoagulation). Women 34.1% overall: 283 (35.2%) vs 263 (33.0%).",
          "src": [
            "B3",
            "B4"
          ]
        },
        {
          "label": "Stroke and bleeding risk",
          "value": "Mean CHA2DS2-VASc score 3.5 (SD 1.3); mean HAS-BLED score 1.2 (SD 0.8). HAS-BLED score of 3 or higher: 25 (3.1%) vs 56 (7.0%).",
          "src": [
            "B3",
            "B4"
          ]
        },
        {
          "label": "Atrial fibrillation pattern",
          "value": "Persistent AF 326 (40.6%) vs 296 (37.1%); paroxysmal AF 477 (59.4%) vs 501 (62.9%).",
          "src": [
            "B4"
          ]
        },
        {
          "label": "Timing of ablation",
          "value": "In the device group, 475 (59.2%) had ablation 90 to 180 days before randomization (sequential closure) and 328 (40.8%) had ablation within 10 days after randomization (concomitant closure). Overall, catheter ablation was performed after randomization in 40.9% of patients. Radiofrequency ablation 59.4%; cryoablation 33.2%.",
          "src": [
            "B5",
            "B6"
          ]
        },
        {
          "label": "Anticoagulant used",
          "value": "Overall, 95.0% of patients received a nonwarfarin anticoagulant: apixaban 59.3%, rivaroxaban 27.2%, edoxaban 4.3%, dabigatran 3.9%, other 0.3%. Throughout the trial, 84.8% of the anticoagulation group continued oral anticoagulation; in the device group, 10.1% were receiving oral anticoagulation at 36 months.",
          "src": [
            "B7"
          ]
        },
        {
          "label": "Crossovers",
          "value": "Fifty device-group patients did not receive a device and continued oral anticoagulation, and 1 anticoagulation-group patient received a device in error. 82 anticoagulation-group patients crossed over to the device group; 67 of them (82%) did so after a primary end-point event.",
          "src": [
            "B8"
          ]
        },
        {
          "label": "Follow-up",
          "value": "36-month follow-up data were available for 758 patients (94.4%) in the device group and 737 (92.5%) in the anticoagulation group. Withdrew consent: 28 (3.5%) vs 43 (5.4%); lost to follow-up: 17 (2.1%) vs 28 (3.5%).",
          "src": [
            "B9"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "Primary and secondary endpoints at 36 months (intention-to-treat, Kaplan-Meier estimates)",
          "arms": [
            "Device group: left atrial appendage closure (N = 803)",
            "Anticoagulation group (N = 797)"
          ],
          "unit": "patients, Kaplan-Meier %",
          "comparisons": [
            "Hazard ratio (95% CI); difference, percentage points"
          ],
          "rows": [
            {
              "label": "Primary safety, tested for superiority: non-procedure-related major or clinically relevant nonmajor bleeding through 36 months",
              "values": [
                "65 (8.5)",
                "137 (18.1)"
              ],
              "effects": [
                "0.44 (0.33 to 0.59); P<0.001 for superiority"
              ],
              "src": [
                "E1",
                "E4",
                "E13"
              ]
            },
            {
              "label": "Primary efficacy, tested for noninferiority: death from any cause, stroke or systemic embolism at 36 months",
              "values": [
                "41 (5.3)",
                "44 (5.8)"
              ],
              "effects": [
                "0.91 (0.59 to 1.39); difference -0.5 percentage points (one-sided 97.5% upper confidence limit, 1.8); P<0.001 for noninferiority; margin 5 percentage points"
              ],
              "src": [
                "E2",
                "E4",
                "E11"
              ]
            },
            {
              "label": "Secondary, tested for noninferiority: ISTH major bleeding, including procedure-related bleeding, through 36 months",
              "values": [
                "30 (3.9)",
                "38 (5.0)"
              ],
              "effects": [
                "0.77 (0.48 to 1.24); difference -1.1 percentage points (one-sided 97.5% upper confidence limit, 1.0); noninferiority P<0.001; superiority P = 0.28; margin 5.25 percentage points"
              ],
              "src": [
                "E3",
                "E4",
                "E12"
              ]
            },
            {
              "label": "Death from any cause (component)",
              "values": [
                "29 (3.8)",
                "34 (4.5)"
              ],
              "effects": [
                "Not reported"
              ],
              "src": [
                "E7"
              ]
            },
            {
              "label": "Ischemic stroke (component)",
              "values": [
                "9 (1.2)",
                "10 (1.3)"
              ],
              "effects": [
                "Not reported"
              ],
              "src": [
                "E7b",
                "E8"
              ]
            },
            {
              "label": "Hemorrhagic stroke",
              "values": [
                "3 (0.4)",
                "3 (0.4)"
              ],
              "effects": [
                "Not reported"
              ],
              "src": [
                "E7b"
              ]
            },
            {
              "label": "Systemic embolism (component)",
              "values": [
                "2 (0.3)",
                "1 (0.1)"
              ],
              "effects": [
                "Not reported"
              ],
              "src": [
                "E7b"
              ]
            },
            {
              "label": "Pericardial effusion requiring intervention",
              "values": [
                "2 (0.3)",
                "5 (0.7)"
              ],
              "effects": [
                "Not reported"
              ],
              "src": [
                "E7b"
              ]
            }
          ],
          "note": "Non-procedure-related events in the device group were those occurring more than 3 days after the procedure. Testing was hierarchical: step 1 was superiority of the primary safety endpoint and noninferiority of the primary efficacy endpoint; step 2 was noninferiority and step 3 superiority of the secondary endpoint. The efficacy difference of -0.5 percentage points had a one-sided 97.5% upper confidence limit of 1.8, below the 5 percentage point margin. The secondary endpoint met noninferiority but not superiority (P = 0.28). The authors say the bleeding reduction was driven largely by clinically relevant nonmajor bleeding, and that deaths accounted for most efficacy events, with none considered related to the device. The Results section prints ischemic stroke in the anticoagulation group as 1.3%, but the Discussion prints 1.4%; the table shows the Results value.",
          "noteSrc": [
            "E5",
            "E6",
            "E2",
            "E11",
            "E3",
            "E9",
            "E10",
            "E7",
            "E7b",
            "E8"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Prespecified subgroups",
          "value": "Prespecified subgroup analyses of the primary and secondary endpoints appeared to be consistent across subgroups by age, sex, CHA2DS2-VASc score, HAS-BLED score and AF type (paroxysmal or persistent). The forest plot is in the supplement, which was not available.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Sensitivity analyses",
          "value": "Sensitivity analyses in the per-protocol and on-treatment populations were consistent with the primary safety endpoint analysis, and primary efficacy results were similar in those populations (supplementary tables, not available here).",
          "src": [
            "S2"
          ]
        },
        {
          "label": "Device procedure and seal",
          "value": "Implantation was considered successful in 753 of 762 patients (98.8%) in whom it was attempted. A complete seal was seen in 81.0% at 3 months and 79.7% at 12 months; the 12-month incidence of device-related thrombus was 1.9%. Most observed leaks were 3 mm or less.",
          "src": [
            "S3",
            "S5"
          ]
        },
        {
          "label": "Device or procedure complications",
          "value": "Complications related to the device or procedure occurred in 22 device-group patients and in 1 anticoagulation-group patient who crossed over to a device (23 patients in the abstract). Pericardial tamponade occurred in 0.3% assigned to closure and 0.7% assigned to anticoagulation.",
          "src": [
            "S3",
            "S6",
            "S4"
          ]
        }
      ],
      "dosing": [
        {
          "label": "Device group regimen in the trial",
          "text": "After implantation, patients received oral anticoagulants and aspirin for 90 days, followed by aspirin alone until 12 months after randomization; the Discussion describes long-term aspirin in most device patients, and the paper does not state the regimen after 12 months. Fifty device-group patients did not receive a device and continued oral anticoagulation.",
          "src": [
            "D1",
            "B8"
          ]
        },
        {
          "label": "Anticoagulation group regimen in the trial",
          "text": "Patients started or continued market-approved agents, and the choice of oral anticoagulant was at the physician's discretion. Overall, 95.0% of patients received a nonwarfarin anticoagulant (DOAC), most often apixaban (59.3%) or rivaroxaban (27.2%).",
          "src": [
            "D2",
            "B7",
            "D3"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Design",
          "value": "Multicenter, open-label, randomized clinical trial. An independent data and safety monitoring committee oversaw safety and conduct; a clinical events committee adjudicated all outcome events and an independent core laboratory assessed imaging, with members unaware of group assignment. The sponsor collected and monitored the data.",
          "src": [
            "C1",
            "C2"
          ]
        },
        {
          "label": "Eligibility and randomization",
          "value": "Patients who underwent catheter ablation with a CHA2DS2-VASc score of at least 2 for men or at least 3 for women, if ablation had been performed 90 to 180 days before randomization or was scheduled within 10 days after randomization. 1:1 assignment, stratified by site and timing of ablation.",
          "src": [
            "C3",
            "C4"
          ]
        },
        {
          "label": "Sample size",
          "value": "1280 patients were estimated to give 86% power for superiority on the primary safety endpoint, assuming bleeding in 14% of the device group and 20% of the anticoagulation group; increased to 1600 for withdrawals and loss to follow-up. 1600 were randomized.",
          "src": [
            "C5",
            "B1"
          ]
        },
        {
          "label": "Follow-up",
          "value": "Visits at 3, 12, 24 and 36 months after randomization. Device imaging (transesophageal echocardiography or computed tomography) at 3 and 12 months.",
          "src": [
            "C6",
            "C7"
          ]
        }
      ],
      "funding": {
        "text": "Funded by Boston Scientific, the manufacturer of the left atrial appendage closure device (WATCHMAN FLX). The paper states that no extramural funding was used. ClinicalTrials.gov NCT03795298.",
        "src": [
          "F1",
          "F2",
          "F3"
        ]
      },
      "limitations": [
        {
          "text": "The authors note that pulsed field ablation was not available at the time of the trial, though they consider it unlikely that ablation technology alters stroke-prevention strategies.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "The authors note that patients with a left ventricular ejection fraction of 30% or less were excluded, so the results may not apply to them.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "The authors note that, although bleeding events were adjudicated by an independent committee, the open-label design could have led patients in the anticoagulation group to seek medical attention more frequently.",
          "src": [
            "LM2"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "B1",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Results section, Patients and Follow-up (PDF p.5)",
        "quote": "Between November 6, 2019, and June 28, 2021, a total of 1600 patients underwent randomization at 106 sites in 10 countries"
      },
      {
        "id": "B2",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Abstract, Results (PDF p.2)",
        "quote": "A total of 803 patients were assigned to undergo left atrial appendage closure, and 797 to receive anticoagulant therapy."
      },
      {
        "id": "B3",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Results section, Patients and Follow-up (PDF p.5)",
        "quote": "The mean (±SD) age of the patients was 69.6±7.7 years and 34.1% were women. The mean CHA2DS2-VASc score was 3.5±1.3, and the mean HAS-BLED score was 1.2±0.8."
      },
      {
        "id": "B4",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Table 1 (PDF p.6)",
        "quote": "Age — yr 69.7±7.4 69.4±7.9 ... Female 283 (35.2) 263 (33.0) ... Persistent 326 (40.6) 296 (37.1) ... Paroxysmal 477 (59.4) 501 (62.9) ... ≥3 25 (3.1) 56 (7.0)"
      },
      {
        "id": "B5",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Table 1 (PDF p.6)",
        "quote": "Sequential LAAC: ablation 90 to 180 days before 475 (59.2) ... Concomitant LAAC: ablation within 10 days after 328 (40.8)"
      },
      {
        "id": "B6",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Results section, Patients and Follow-up (PDF p.5)",
        "quote": "Catheter ablation was performed after randomization in 40.9% of the patients (Table 1). Radiofrequency ablation was used in 59.4% of the patients, and cryoablation in 33.2%."
      },
      {
        "id": "B7",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Results section, Patients and Follow-up (PDF p.5)",
        "quote": "Overall, 95.0% of the patients received a nonwarfarin anticoagulant (59.3% received apixaban, 27.2% rivaroxaban, 4.3% edoxaban, 3.9% dabigatran, and 0.3% other). Throughout the trial, 84.8% of the patients in the anticoagulation group continued to receive oral anticoagulation. In the device group, 10.1% of patients were receiving oral anticoagulation at 36 months (Fig. S1)."
      },
      {
        "id": "B8",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Results section, Patients and Follow-up (PDF p.5)",
        "quote": "Fifty patients in the device group did not receive ... a device and continued treatment with oral anticoagulation, and 1 patient who was assigned to the anticoagulation group received a device in error. A total of 82 patients in the anticoagulation group crossed over to the device group; 67 of these patients (82%) did so after a primary end-point event occurred (Table S6)."
      },
      {
        "id": "B9",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Results section, Patients and Follow-up (PDF p.5)",
        "quote": "Follow-up data at 36 months were available for 758 patients (94.4%) in the device group and 737 (92.5%) in the anticoagulation group. A total of 28 patients (3.5%) in the device group and 43 (5.4%) in the anticoagulation group withdrew consent, and 17 (2.1%) and 28 (3.5%) patients, respectively, were lost to followup"
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Results section, End Points (PDF p.7)",
        "quote": "All analyses were performed in the intention-to- ... treat population. Non–procedure-related major bleeding or clinically relevant nonmajor bleeding (primary safety end point) occurred in 65 patients (Kaplan–Meier estimate, 8.5%) in the device group and in 137 patients (Kaplan–Meier estimate, 18.1%) in the anticoagulation group (hazard ratio, 0.44; 95% confidence interval [CI], 0.33 to 0.59; P<0.001 for superiority) (Table 2, Fig. 2, and Table S14)."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Results section, End Points (PDF p.7)",
        "quote": "Death from any cause, stroke, or systemic embolism at 36 months (primary efficacy end point) occurred in 41 patients (Kaplan–Meier estimate, 5.3%) in the device group and in 44 patients (Kaplan–Meier estimate, 5.8%) in the anticoagulation group, for a difference of −0.5 percentage points (hazard ratio, 0.91; 95% CI, 0.59 to 1.39; one-sided 97.5% upper confidence limit, 1.8; P<0.001 for noninferiority) (Table 2, and Fig. 2)."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Results section, End Points (PDF p.7)",
        "quote": "ISTH major bleeding, including procedurerelated bleeding, through 36 months (secondary end point) occurred in 30 patients (Kaplan– ... Meier estimate, 3.9%) in the device group and in 38 patients (Kaplan–Meier estimate, 5.0%) in the anticoagulation group, for a difference of −1.1 percentage points (hazard ratio, 0.77; 95% CI, 0.48 to 1.24; one-sided 97.5% upper confidence limit, 1.0), which met the criterion for noninferiority (P<0.001) but not superiority (P = 0.28)"
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Table 2 (PDF p.7)",
        "quote": "Safety: non–procedure-related bleeding† Superiority 65 (8.5) 137 (18.1) — <0.001 ... Efficacy: death from any cause, stroke, Noninferiority, with 5.0-per‑ 41 (5.3) 44 (5.8) −0.5 (1.8) <0.001 ... Major bleeding event§ Noninferiority, with 30 (3.9) 38 (5.0) –1.1 (1.0) <0.001"
      },
      {
        "id": "E5",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Table 2 footnotes (PDF p.7)",
        "quote": "Non–procedure-related bleeding was a composite of ISTH major bleeding or clinically relevant nonmajor bleeding. Non–procedure-related events were those that occurred after 3 days following the procedure in the device group."
      },
      {
        "id": "E6",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Table 2 footnotes (PDF p.7)",
        "quote": "Testing was performed in a hierarchical manner, with each step needing to reject the null hypothesis in order to proceed to the next step. Step 1 was superiority testing of the primary safety end point and noninferiority testing of the primary efficacy end point, step 2 was nonin‑ feriority testing of the secondary end point, step 3 was superiority testing of the secondary end point, and step 4 was superiority testing of the primary efficacy end point."
      },
      {
        "id": "E7",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Results section, End Points (PDF p.7)",
        "quote": "By 36 months, death from any cause had occurred in 29 patients (Kaplan–Meier estimate, 3.8%) in the device group and 34 patients (Kaplan–Meier estimate, 4.5%) in the anticoagulation group, and ischemic stroke had occurred in"
      },
      {
        "id": "E7b",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Results section, End Points (PDF p.8)",
        "quote": "9 patients (Kaplan–Meier estimate, 1.2%) and 10 patients (Kaplan–Meier estimate, 1.3%) in the two groups, respectively. Hemorrhagic stroke had occurred in 3 patients (Kaplan–Meier estimate, 0.4%) in each group. Systemic embolism had occurred in 2 patients (Kaplan–Meier estimate, 0.3%) in the device group and in 1 patient (Kaplan–Meier estimate, 0.1%) in the anticoagulation group, and pericardial effusion requiring intervention had occurred in 2 patients (Kaplan–Meier estimate, 0.3%) and 5 patients (Kaplan–Meier estimate, 0.7%), respectively."
      },
      {
        "id": "E8",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Discussion section (PDF p.10)",
        "quote": "the observed incidence of ischemic stroke in our trial appeared to be similar in the two groups (occurring in 1.2% of patients assigned to undergo left atrial appendage closure and in 1.4% of those assigned to oral anticoagulation)."
      },
      {
        "id": "E9",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Discussion section (PDF p.8)",
        "quote": "The 56% lower risk of non– ... procedure-related bleeding with left atrial appendage closure than with oral anticoagulation was driven largely by clinically relevant nonmajor bleeding"
      },
      {
        "id": "E10",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Discussion section (PDF p.8)",
        "quote": "Deaths from any cause accounted for most of the efficacy end-point events and the incidence appeared to be similar in the two groups. None of the deaths were considered to be related to the device."
      },
      {
        "id": "E11",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Methods section, Statistical Analysis (PDF p.4)",
        "quote": "The trial had 85% power to detect noninferiority with respect to the primary efficacy end point in the intention-to-treat population, with a noninferiority margin of 5 percentage points. ... A noninferiority margin of 5 percentage points, representing a relative risk of 1.5, was chosen"
      },
      {
        "id": "E12",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Methods section, Statistical Analysis (PDF p.4)",
        "quote": "If the criteria for success regarding the primary end points were met, the statistical analysis plan allowed for hierarchical testing for noninferiority of the secondary end point, with a noninferiority margin of 5.25 percentage points."
      },
      {
        "id": "E13",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Methods section, End Points (PDF p.4)",
        "quote": "The primary safety end point was non–procedurerelated bleeding — a combination of major bleeding (as defined by the International Society on Thrombosis and Haemostasis [ISTH]) and clinically relevant nonmajor bleeding ... The secondary end point was ISTH major bleeding, including procedure-related bleeding, through 36 months."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Results section, End Points (PDF p.7)",
        "quote": "Results of prespecified subgroup analyses of the primary and secondary end points appeared to be consistent across subgroups stratified according to age, sex, CHA2DS2-VASc score, HAS-BLED score, and type of atrial fibrillation (paroxysmal or persistent) (Fig. S3)."
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Results section, End Points (PDF p.7)",
        "quote": "Results of sensitivity analyses (assessed in the perprotocol and on-treatment populations) were consistent with the results of the primary end-point analysis (Table S15 and S16)."
      },
      {
        "id": "S3",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Results section, Patients and Follow-up (PDF p.5)",
        "quote": "In the device group, implantation was considered by investigators to be successful in 753 of the 762 patients (98.8%) in whom implantation was attempted. Complications related to the device or procedure occurred in 22 patients in the device group and in 1 patient in the anticoagulation group who crossed over to receive a device (Table S12). A complete seal of the left atrial appendage with the device was observed in 81.0% of the patients at 3 months and in 79.7% of the patients at 12 months. The 12-month incidence of device-related thrombus was 1.9% (Table S13)."
      },
      {
        "id": "S4",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Discussion section (PDF p.10)",
        "quote": "pericardial tamponade, occurred in 0.3% of patients assigned to undergo left atrial appendage closure and in 0.7% assigned to receive oral anticoagulation."
      },
      {
        "id": "S5",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Discussion section (PDF p.10)",
        "quote": "Most observed leaks were 3 mm or less."
      },
      {
        "id": "S6",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Abstract, Results (PDF p.2)",
        "quote": "Complications related to the appendage closure device or procedure occurred in 23 patients."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Methods section, Treatment Protocol and Follow-up (PDF p.3)",
        "quote": "After implantation, patients received oral anti- ... coagulants and aspirin for 90 days, followed by ... aspirin alone until 12 months after randomization."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Methods section, Treatment Protocol and Follow-up (PDF p.4)",
        "quote": "agulation group started or continued receiving market-approved agents. The choice of oral anticoagulant was at the discretion of the physician."
      },
      {
        "id": "D3",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Discussion section (PDF p.8)",
        "quote": "(95%) of patients receiving nonvitamin K antagonists (direct oral anticoagulants)."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Methods section, Trial Design (PDF p.3)",
        "quote": "The OPTION trial was a multicenter, randomized"
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Methods section, Trial Design (PDF p.3)",
        "quote": "An independent data and safety monitoring committee oversaw patient safety and trial conduct (Table S2). A clinical events committee adjudicated all outcome events (Table S3), and staff at an independent core laboratory assessed all imaging; the members of the clinical events committee and the laboratory staff were unaware of the group assignments. The sponsor collected and monitored the trial data"
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Methods section, Patients (PDF p.3)",
        "quote": "Patients who underwent catheter ablation and had a CHA2DS2-VASc score of at least 2 for men or at least 3 for women were eligible for randomization if the ablation had been performed 90 to 180 days before randomization or was scheduled to be performed within 10 days after randomization."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Methods section, Patients (PDF p.3)",
        "quote": "Patients were assigned in a 1:1 ratio to undergo left atrial appendage closure (device group) or receive oral anticoagulation (anticoagu- ... lation group), with randomization stratified ac- ... cording to site and timing of the catheter ablation"
      },
      {
        "id": "C5",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Methods section, Statistical Analysis (PDF p.4)",
        "quote": "we estimated that a sample size of 1280 patients would provide the trial with 86% power to show the superiority of left atrial appendage closure to oral anticoagulation alone, assuming an incidence of bleeding ... of 14% in the device group and 20% in the anticoagulation group. We increased the sample size to 1600 patients to allow for withdrawals and loss to follow-up."
      },
      {
        "id": "C6",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Methods section, Treatment Protocol and Follow-up (PDF p.4)",
        "quote": "Follow-up visits occurred at 3, 12, 24, and 36 months after randomization."
      },
      {
        "id": "C7",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Methods section, Treatment Protocol and Follow-up (PDF p.3)",
        "quote": "Follow-up imaging of the device (by transesoph- ... ageal echocardiography [recommended] or com- ... puted tomography) was performed at 3 months"
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Methods section, Trial Design (PDF p.3)",
        "quote": "the manufacturer of the left atrial appendage clo- ... sure device (WATCHMAN FLX, Boston Scientific)."
      },
      {
        "id": "F2",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Discussion section, funding statement (PDF p.10)",
        "quote": "Supported by Boston Scientific. No extramural funding was used to support this work."
      },
      {
        "id": "F3",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Abstract, Conclusions (PDF p.2)",
        "quote": "(Funded by Boston Scientific; OPTION ClinicalTrials.gov number, NCT03795298.)"
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Discussion section, limitations (PDF p.10)",
        "quote": "Our trial has limitations. At the time of the trial, pulsed field ablation was not available; however, the type of ablation technology used is unlikely to alter the strategies used for stroke prevention. Patients with a left ventricular ejection fraction of 30% or less were excluded from the trial, and our results may not be applicable to these patients."
      },
      {
        "id": "LM2",
        "doc": "main",
        "locus": "Main (publisher's PDF from a university repository, with a repository cover page; N Engl J Med 2025;392:1277-1287), Discussion section, limitations (PDF p.10)",
        "quote": "Although all bleeding events were adjudicated by an independent clinical events committee, the open-label design could have led patients in the anticoagulation group to seek medical attention more frequently."
      }
    ]
  }
};

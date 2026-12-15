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
  "bridge": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 71.8 vs 71.6 years (no bridging vs bridging).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Men",
          "value": "73.3% vs 73.4%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Weight",
          "value": "Mean 96.2 vs 95.4 kg.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Stroke risk",
          "value": "Mean CHADS2 2.3 vs 2.4; overall, 38.3% had a CHADS2 score of 3 or higher.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Prior stroke or TIA",
          "value": "Stroke 8.3% vs 10.6%; transient ischemic attack 8.3% vs 8.2%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Heart failure or LV dysfunction",
          "value": "30.4% vs 33.2%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Mitral valve disease",
          "value": "17.4% vs 15.2% (valvular AF, including mitral disease, was eligible).",
          "src": [
            "A1",
            "A3"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "Mean 88.1 vs 87.6 mL/min; below 30 mL/min was excluded.",
          "src": [
            "A1",
            "A3"
          ]
        },
        {
          "label": "Antiplatelet use",
          "value": "Aspirin 34.1% vs 35.2%; clopidogrel 3.2% vs 2.2%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Race",
          "value": "White 90.5% vs 90.9%.",
          "src": [
            "A1"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "Outcomes at 30 days after the procedure",
          "arms": [
            "No bridging (placebo)",
            "Bridging (dalteparin)"
          ],
          "unit": "no. (%); 918 vs 895 patients with outcome data",
          "comparisons": [
            "No bridging vs bridging"
          ],
          "rows": [
            {
              "label": "Arterial thromboembolism (primary)",
              "values": [
                "4 (0.4)",
                "3 (0.3)"
              ],
              "effects": [
                "Difference 0.1 percentage points (95% CI −0.6 to 0.8); P=0.01 for noninferiority, P=0.73 for superiority"
              ],
              "src": [
                "E1",
                "E2"
              ]
            },
            {
              "label": "Stroke",
              "values": [
                "2 (0.2)",
                "3 (0.3)"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Transient ischemic attack",
              "values": [
                "2 (0.2)",
                "0"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Systemic embolism",
              "values": [
                "0",
                "0"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major bleeding (primary safety)",
              "values": [
                "12 (1.3)",
                "29 (3.2)"
              ],
              "effects": [
                "RR 0.41 (95% CI 0.20–0.78); P=0.005 for superiority"
              ],
              "src": [
                "E1",
                "E3"
              ]
            },
            {
              "label": "Minor bleeding",
              "values": [
                "110 (12.0)",
                "187 (20.9)"
              ],
              "effects": [
                "P<0.001"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Myocardial infarction",
              "values": [
                "7 (0.8)",
                "14 (1.6)"
              ],
              "effects": [
                "P=0.10"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Deep-vein thrombosis",
              "values": [
                "0",
                "1 (0.1)"
              ],
              "effects": [
                "P=0.25"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Pulmonary embolism",
              "values": [
                "0",
                "1 (0.1)"
              ],
              "effects": [
                "P=0.25"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Death",
              "values": [
                "5 (0.5)",
                "4 (0.4)"
              ],
              "effects": [
                "P=0.88"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Arterial thromboembolism, as-treated",
              "values": [
                "3/875 (0.3)",
                "3/847 (0.4)"
              ],
              "effects": [
                "Difference 0.0 percentage points (95% CI −0.7 to 0.7); P=0.006 for noninferiority"
              ],
              "src": [
                "E2"
              ]
            }
          ],
          "note": "Patients with arterial thromboembolism had a mean CHADS2 score of 2.6 (range 1 to 4); five of the seven events followed a minor procedure, at a median of 19.0 days. Major bleeding occurred at a median of 7.0 days after the procedure, and none was fatal.",
          "noteSrc": [
            "E2",
            "E3"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Major bleeding",
          "value": "About 52 patients managed without bridging instead of with dalteparin bridging to avoid one major bleed over 30 days (crude, from Table 3).",
          "src": [
            "N1"
          ]
        },
        {
          "label": "Minor bleeding",
          "value": "About 11 patients managed without bridging to avoid one minor bleed (crude, from Table 3).",
          "src": [
            "N2"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Warfarin was stopped 5 days before the procedure. Dalteparin 100 IU/kg or matching placebo was injected subcutaneously twice daily from 3 days before the procedure, with the last preprocedure dose about 24 hours before, then restarted 12 to 24 hours after a minor (low-bleeding-risk) procedure or 48 to 72 hours after a major (high-bleeding-risk) procedure and continued until the INR was 2.0 or higher once. Warfarin was restarted the evening of or the day after the procedure at the usual dose.",
          "src": [
            "D1"
          ]
        },
        {
          "label": "INR check",
          "text": "The protocol called for an INR 1 day before the procedure, with oral vitamin K 1.0 to 2.5 mg if it was above 1.8 and optional vitamin K at 1.5 to 1.8.",
          "src": [
            "D1"
          ]
        },
        {
          "label": "As given",
          "text": "Mean 5.0 doses before and 16.0 doses after the procedure; mean dalteparin dose 9093 IU twice daily; all protocol doses given in 86.5% before and 96.5% after the procedure.",
          "src": [
            "D2"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The FRAGMIN label lists unstable angina and non-Q-wave MI prophylaxis, DVT prophylaxis, extended VTE treatment in adults with cancer, and pediatric VTE treatment; perioperative bridging during warfarin interruption is not among its listed indications.",
          "src": [
            "L1"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Enrollment",
          "value": "1884 patients at 108 sites in the United States and Canada, July 2009 to December 2014 (950 no bridging, 934 bridging); 71 withdrew without outcome data, leaving 1813 analyzed. 1722 had the planned procedure.",
          "src": [
            "C1",
            "C2"
          ]
        },
        {
          "label": "Procedures",
          "value": "Most common were gastrointestinal (44.0%), cardiothoracic (17.2%) and orthopedic (9.2%). 89.4% were minor by the trial classification, but investigators treated 69.1% as low bleeding risk.",
          "src": [
            "C2"
          ]
        },
        {
          "label": "Design",
          "value": "Randomized, double-blind, placebo-controlled; matching placebo in identical vials; outcomes adjudicated independently and blindly.",
          "src": [
            "C3"
          ]
        },
        {
          "label": "Statistics",
          "value": "Noninferiority margin 1.0 percentage point (one-sided 0.025). The original target was 1813 per group; after lower-than-expected event rates the sample size was revised to 2526 and then to 1882.",
          "src": [
            "C4"
          ]
        }
      ],
      "funding": {
        "text": "National Heart, Lung, and Blood Institute grants for the clinical and data coordinating centers. Eisai supplied dalteparin through an unrestricted investigator-initiated grant and had no role in design, conduct, analysis or the manuscript.",
        "src": [
          "F1",
          "C3"
        ]
      },
      "limitations": [
        {
          "text": "Few patients had a CHADS2 score of 5 or 6, and major procedures with high thromboembolic and bleeding risk (carotid endarterectomy, major cancer surgery, cardiac surgery, neurosurgery) were not represented.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "Patients with mechanical heart valves were not included, and the authors say the findings do not apply to them.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "Arterial thromboembolism was rarer than expected (0.4% observed vs about 1.0% planned), and the authors call the 1.0-point noninferiority margin large relative to the observed rate.",
          "src": [
            "LM2"
          ]
        },
        {
          "text": "The sample size was cut because of the low event rate; the authors state power was kept for the two primary end points.",
          "src": [
            "LM2"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main (PMC author manuscript, PMC4931686), Table 1",
        "quote": "Characteristic | No Bridging (N = 950) | Bridging (N = 934) Age — yr | 71.8±8.74 | 71.6±8.88 Male sex — no. (%) | 696 (73.3) | 686 (73.4) ... White | 860 (90.5) | 849 (90.9) ... Weight — kg | 96.2±24.87 | 95.4±23.50 CHADS 2 score ‡ Mean | 2.3±1.03 | 2.4±1.07 ... CHF or left ventricular dysfunction — no. (%) | 289 (30.4) | 310 (33.2) ... Stroke — no. (%) | 79 (8.3) | 99 (10.6) Transient ischemic attack — no. (%) | 79 (8.3) | 77 (8.2) Mitral valve disease — no. (%) | 165 (17.4) | 142 (15.2) ... Creatinine clearance — ml/min | 88.1±39.50 | 87.6±40.14 Medication use — no. (%) Aspirin | 324 (34.1) | 329 (35.2) Clopidogrel | 30 (3.2) | 21 (2.2)"
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main (PMC author manuscript, PMC4931686), Results section (Patients)",
        "quote": "The mean CHADS 2 score (CHADS 2 scores range from 1 to 6, with higher scores indicating a greater risk of stroke) was 2.3; 38.3% of patients had a CHADS 2 score of 3 or higher."
      },
      {
        "id": "A3",
        "doc": "main",
        "locus": "Main (PMC author manuscript, PMC4931686), Methods section (Patients)",
        "quote": "(patients with atrial fibrillation associated with valvular disease, including mitral valve disease, were eligible) ... Patients were not eligible if they had one or more of the following: a mechanical heart valve; stroke, systemic embolism, or transient ischemic attack within the previous 12 weeks; major bleeding within the previous 6 weeks; creatinine clearance of less than 30 ml per minute"
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main (PMC author manuscript, PMC4931686), Table 3",
        "quote": "Outcome | No Bridging (N = 918) | Bridging (N = 895) | P Value number of patients (percent) Primary Arterial thromboembolism | 4 (0.4) | 3 (0.3) | 0.01 * , 0.73 † Stroke | 2 (0.2) | 3 (0.3) | Transient ischemic attack | 2 (0.2) | 0 | Systemic embolism | 0 | 0 | Major bleeding | 12 (1.3) | 29 (3.2) | 0.005 † Secondary Death | 5 (0.5) | 4 (0.4) | 0.88 † Myocardial infarction | 7 (0.8) | 14 (1.6) | 0.10 † Deep-vein thrombosis | 0 | 1 (0.1) | 0.25 † Pulmonary embolism | 0 | 1 (0.1) | 0.25 † Minor bleeding | 110 (12.0) | 187 (20.9) | <0.001 †"
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main (PMC author manuscript, PMC4931686), Results section (Study Outcomes)",
        "quote": "At 30 days after the procedure, the incidence of arterial thromboembolism was 0.4% (four events among 918 patients) in the no-bridging group and 0.3% (three events among 895 patients) in the bridging group (mean between-group difference, 0.1 percentage points; 95% confidence interval [CI], −0.6 to 0.8; P = 0.01 for noninferiority; P = 0.73 for superiority) ( Table 3 ). In an as-treated analysis, the rates of arterial thromboembolism were 0.3% (three events among 875 patients) in the no-bridging group and 0.4% (three events among 847 patients) in the bridging group (mean between-group difference, 0.0 percentage points; 95% CI, −0.7 to 0.7; P = 0.006 for noninferiority). Patients in whom arterial thromboembolism occurred had a mean CHADS 2 score of 2.6 (range, 1 to 4), and five of the seven events occurred after a minor procedure. The median time to an arterial thromboembolism event after the procedure was 19.0 days"
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main (PMC author manuscript, PMC4931686), Results section (Study Outcomes)",
        "quote": "Major bleeding occurred in 1.3% of the patients (12 of 918) in the no-bridging group and in 3.2% (29 of 895) in the bridging group, which indicated that no bridging was superior to bridging with regard to major bleeding (relative risk, 0.41; 95% CI, 0.20 to 0.78; P = 0.005). None of the instances of major bleeding were fatal. ... The median time to a major bleeding outcome after the procedure was 7.0 days"
      },
      {
        "id": "N1",
        "doc": "arithmetic",
        "locus": "Derived from Table 3 (Main, PMC4931686)",
        "quote": "Major bleeding | 12 (1.3) | 29 (3.2) | 0.005 †",
        "arithmetic": "29/895 = 3.24%; 12/918 = 1.31%; 3.24 − 1.31 = 1.93 percentage points; 100/1.93 = 51.8 (about 52). Crude 30-day proportions, not from the paper."
      },
      {
        "id": "N2",
        "doc": "arithmetic",
        "locus": "Derived from Table 3 (Main, PMC4931686)",
        "quote": "Minor bleeding | 110 (12.0) | 187 (20.9) | <0.001 †",
        "arithmetic": "187/895 = 20.89%; 110/918 = 11.98%; 20.89 − 11.98 = 8.91 percentage points; 100/8.91 = 11.2 (about 11). Crude 30-day proportions, not from the paper."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main (PMC author manuscript, PMC4931686), Methods section (Procedures) and Figure 1 legend",
        "quote": "Warfarin treatment was stopped 5 days before the procedure, and administration of the study drug (dalteparin or matching placebo) was started 3 days before the procedure. The last preprocedure dose of dalteparin or placebo was given in the morning approximately 24 hours before the procedure. ... Warfarin treatment was restarted on the evening of or the day after the procedure, at the patient’s usual dose. Administration of dalteparin or placebo was resumed 12 to 24 hours after a minor (or low-bleeding-risk) procedure and 48 to 72 hours after a major (or high-bleeding-risk) procedure. ... It was recommended that the international normalized ratio (INR) be measured 1 day before the procedure; if the INR was greater than 1.8, oral vitamin K (1.0 to 2.5 mg) was recommended; if the INR was 1.5 to 1.8, oral vitamin K was optional. ... Administration of the study drug was continued after the procedure until the INR was 2.0 or higher on one occasion. ... dalteparin sodium (100 IU per kilogram of body weight administered subcutaneously twice daily)"
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main (PMC author manuscript, PMC4931686), Results section (Perioperative Anticoagulant Management)",
        "quote": "The mean (±SD) number of doses of study drug administered was 5.0±1.1 before the procedure and 16.0±7.9 after the procedure ( Table 2 ). The mean dose of dalteparin administered was 9093±2240 IU subcutaneously twice daily. Adherence to the study-drug protocol, defined as administration of 100% of protocol-specified doses of study drug, was 86.5% before the procedure and 96.5% after the procedure."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main (PMC author manuscript, PMC4931686), Results section (Patients)",
        "quote": "we recruited 1884 patients during the period from July 2009 through December 2014 at 108 sites in the United States and Canada; 950 patients were assigned to the placebo (no-bridging) group, and 934 patients were assigned to receive bridging treatment with dalteparin (bridging group)."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main (PMC author manuscript, PMC4931686), Results section (Patients; Study Outcomes)",
        "quote": "Of the 1884 patients enrolled in the trial, 1722 actually underwent the anticipated procedure (as-treated group), and 162 did not. ... The most common procedures were gastrointestinal (44.0%), cardiothoracic (17.2%), and orthopedic (9.2%). Overall, 89.4% of patients underwent a procedure that was classified as minor (low bleeding risk) according to the prespecified classification; however, 69.1% were treated as having a low bleeding risk by the site investigator. ... Of the 1884 patients enrolled in the trial, 71 discontinued participation and did not provide outcome data; therefore, data from 1813 patients were available for the analysis"
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main (PMC author manuscript, PMC4931686), Methods section (Study Design and Oversight; Procedures; Study Outcomes)",
        "quote": "The BRIDGE trial was a randomized, double-blind, placebo-controlled trial. ... Eisai donated the dalteparin, and University of Iowa Pharmaceuticals prepared the matching placebo. Eisai had no role in the design or conduct of the study, the analysis of the data, or the preparation of the manuscript. ... The study drugs were provided in identical vials. ... All study outcomes were independently and blindly adjudicated."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main (PMC author manuscript, PMC4931686), Methods section (Statistical Analysis)",
        "quote": "The primary analysis of efficacy was a noninferiority analysis with a one-sided test at the 0.025 level. The noninferiority margin was set at 1.0%. ... the required sample size was 1813 per group. ... we determined that a revised sample size of 2526 would provide at least 90% power for each primary end point. ... A revised sample size of 1882 was calculated on the basis of the estimate that this would provide nearly 90% power for the two primary end points."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main (PMC author manuscript, PMC4931686), Acknowledgments section",
        "quote": "Supported by grants from the National Heart, Lung, and Blood Institute for the clinical coordinating center (U01HL087229 ... and for the data coordinating center (U01HL086755 ... Eisai supplied the active drug, dalteparin sodium (Fragmin), through an unrestricted investigator-initiated grant"
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main (PMC author manuscript, PMC4931686), Discussion section (limitations)",
        "quote": "Few patients had a CHADS 2 score of 5 or 6, although the mean score of 2.3 is similar to that among patients with atrial fibrillation who were assessed in recent trials and patient registries ... Patients undergoing major surgical procedures associated with high rates of arterial thromboembolism and bleeding (e.g., carotid endarterectomy, major cancer surgery, cardiac surgery, or neurosurgery) 19 , 33 were not represented in the trial ... In addition, the findings should not be applied to patients with mechanical heart valves, who were specifically not included in the trial."
      },
      {
        "id": "LM2",
        "doc": "main",
        "locus": "Main (PMC author manuscript, PMC4931686), Discussion section (limitations)",
        "quote": "Second, the overall rate of arterial thromboembolism was lower than expected, which potentially affected the power of the trial to detect a benefit associated with bridging. Although we had expected perioperative arterial thromboembolism rates to be approximately 1.0%, 8 , 9 , 12 , 24 the observed rate (0.4%) is similar to rates in recent studies ... In addition, the noninferiority margin we selected turned out to be large in relation to the actual observed event rate ... Fourth, the reduction in the study sample size may raise concerns. This reduction was driven by the lower rate of arterial thromboembolism overall, with the proviso that power was maintained to address the primary study hypotheses."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "FRAGMIN label (DailyMed setid 23527b8b-9b28-4e6d-9751-33b143975ac7, v29, effective 2026-12-08), Highlights (Indications and Usage, 1.1 to 1.5)",
        "quote": "indicated for • Prophylaxis of ischemic complications of unstable angina and non-Q-wave myocardial infarction ( 1.1 ) • Prophylaxis of deep vein thrombosis (DVT) in abdominal surgery, hip replacement surgery or medical patients with severely restricted mobility during acute illness ( 1.2 ) • Extended treatment of symptomatic venous thromboembolism (VTE) to reduce the recurrence in adult patients with cancer. In these patients, the FRAGMIN therapy begins with the initial VTE treatment and continues for six months ( 1.3 ) • Treatment of symptomatic venous thromboembolism (VTE) to reduce the recurrence in pediatric patients from birth (gestational age at least 35 weeks) ( 1.4 ) • Limitations of Use FRAGMIN is not indicated for the acute treatment of VTE ( 1.5 )"
      }
    ]
  },
  "pause": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 73.1, 72.4 and 72.0 years (apixaban, dabigatran and rivaroxaban cohorts).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Men",
          "value": "64.0%, 68.6% and 67.0%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Stroke risk",
          "value": "Mean CHA2DS2-VASc 3.5, 3.5 and 3.3; mean CHADS2 2.1, 2.2 and 2.0.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function (CrCl)",
          "value": "Mean 77.9, 85.9 and 82.2 mL/min (Cockcroft–Gault). Excluded below 25 mL/min on apixaban and below 30 mL/min on dabigatran or rivaroxaban.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Lower-dose DOAC",
          "value": "20.0%, 37.1% and 16.7% were on the lower dose (apixaban 2.5 mg twice daily, dabigatran 110 mg twice daily or rivaroxaban 15 mg daily).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Antiplatelet use",
          "value": "Aspirin 12.4%, 14.7% and 9.1%; a P2Y12 inhibitor 0.9%, 1.0% and 1.0%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Active cancer",
          "value": "8.3%, 8.5% and 9.9%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Race",
          "value": "White 95.8%, 97.9% and 96.6%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Procedures",
          "value": "High bleeding risk 32.3%, 34.1% and 34.5%; neuraxial anesthesia 8.2%, 8.5% and 6.5%.",
          "src": [
            "A1"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "30-day outcomes by DOAC cohort (primary analysis, at least 1 dose interrupted)",
          "arms": [
            "Apixaban (n=1257)",
            "Dabigatran (n=668)",
            "Rivaroxaban (n=1082)"
          ],
          "unit": "no. (%) [95% CI]; the CI is 1-sided for major bleeding and arterial thromboembolism and 2-sided for the other outcomes",
          "rows": [
            {
              "label": "Major bleeding (primary)",
              "values": [
                "17 (1.35) [0–2.00]",
                "6 (0.90) [0–1.73]",
                "20 (1.85) [0–2.65]"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Arterial thromboembolism (primary)",
              "values": [
                "2 (0.16) [0–0.48]",
                "4 (0.60) [0–1.33]",
                "4 (0.37) [0–0.82]"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Death",
              "values": [
                "3 (0.24) [0.08–0.70]",
                "3 (0.45) [0.15–1.31]",
                "3 (0.28) [0.09–0.81]"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Myocardial infarction",
              "values": [
                "1 (0.08)",
                "0",
                "0"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Deep vein thrombosis",
              "values": [
                "2 (0.16)",
                "1 (0.15)",
                "0"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Pulmonary embolism",
              "values": [
                "4 (0.32)",
                "1 (0.15)",
                "1 (0.09)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Clinically relevant nonmajor bleeding",
              "values": [
                "21 (1.67) [1.10–2.54]",
                "13 (1.95) [1.14–3.30]",
                "26 (2.4) [1.65–3.50]"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Minor bleeding",
              "values": [
                "54 (4.3)",
                "38 (5.69)",
                "62 (5.73)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major bleeding, per-protocol, %",
              "values": [
                "1.2 [0–1.89]",
                "1.0 [0–1.93]",
                "1.69 [0–2.53]"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Arterial thromboembolism, per-protocol, %",
              "values": [
                "0.19 [0–0.56]",
                "0.50 [0–1.25]",
                "0.42 [0–0.94]"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Residual level below 50 ng/mL at surgery, %",
              "values": [
                "90.5",
                "95.1",
                "96.8"
              ],
              "src": [
                "E3"
              ]
            }
          ],
          "note": "One-sided P values against the 2% major-bleeding threshold: apixaban .051, dabigatran .02, rivaroxaban .36; against the 1.5% arterial thromboembolism threshold: <.001, .03 and .001. All arterial thromboembolic events were ischemic strokes. Levels were measured in 2541 patients (84.5%) and were not available to clinicians.",
          "noteSrc": [
            "E1",
            "E3",
            "C3",
            "C6"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Procedure bleeding risk",
          "value": "Major bleeding with high-bleeding-risk procedures 2.96%, 0.88% and 2.95%; with low-bleeding-risk procedures 0.59%, 0.91% and 1.27%. The authors note bleeding appeared higher after high-bleeding-risk procedures in the apixaban and rivaroxaban cohorts.",
          "src": [
            "S1",
            "S2"
          ]
        },
        {
          "label": "High-bleeding-risk residual levels",
          "value": "Of 1007 patients with a high-bleeding-risk procedure, 832 (82.6%) had a level measured; 98.8% were below 50 ng/mL. A level of 30 to 49.9 ng/mL was found in 4.8% (apixaban), 0.55% (dabigatran) and 14.0% (rivaroxaban).",
          "src": [
            "E3"
          ]
        },
        {
          "label": "Dabigatran with CrCl below 50 mL/min",
          "value": "Patients with a low-bleeding-risk (54) or high-bleeding-risk (26) procedure had a longer preoperative interruption: median 64.4 and 110.2 hours.",
          "src": [
            "D2"
          ]
        },
        {
          "label": "Neuraxial anesthesia",
          "value": "230 patients had neuraxial anesthesia and were managed the same as all 1007 high-bleeding-risk patients.",
          "src": [
            "LM3"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the study",
          "text": "Patients were long-term users of apixaban 5 or 2.5 mg twice daily, dabigatran 150 or 110 mg twice daily, or rivaroxaban 20 or 15 mg daily. The DOAC was omitted 1 day before a low-bleeding-risk procedure and 2 days before a high-bleeding-risk procedure (longer for dabigatran with CrCl below 50 mL/min), and resumed about 24 hours after a low-bleeding-risk procedure or 48 to 72 hours after a high-bleeding-risk procedure once hemostasis was achieved. No heparin bridging; patients at high VTE risk could get prophylactic-dose heparin after surgery.",
          "src": [
            "A2",
            "D1",
            "D3"
          ]
        },
        {
          "label": "Measured intervals",
          "text": "Median interruption before low-bleeding-risk procedures 39.3 hours (apixaban), 39.7 hours (dabigatran, CrCl ≥50 mL/min) and 48 hours (rivaroxaban); before high-bleeding-risk procedures 63.8, 63.2 and 72 hours. Prophylactic-dose LMWH after high-bleeding-risk procedures: 32.8%, 37.3% and 35.1%.",
          "src": [
            "D2"
          ]
        },
        {
          "label": "Current U.S. label: apixaban",
          "text": "The ELIQUIS label lists stopping at least 48 hours before procedures with a moderate or high bleeding risk and at least 24 hours before low-risk procedures, says bridging during the 24 to 48 hours off drug is not generally required, and lists restarting once adequate hemostasis is established.",
          "src": [
            "L1"
          ]
        },
        {
          "label": "Current U.S. label: rivaroxaban",
          "text": "The XARELTO label lists stopping at least 24 hours before the procedure and restarting as soon as adequate hemostasis is established.",
          "src": [
            "L2"
          ]
        },
        {
          "label": "Current U.S. label: dabigatran",
          "text": "The PRADAXA capsule label lists stopping 1 to 2 days (CrCl ≥ 50 mL/min) or 3 to 5 days (CrCl < 50 mL/min) before invasive or surgical procedures, with longer times considered for major surgery or spinal procedures. Its AF doses are 150 mg twice daily (CrCl > 30 mL/min) and 75 mg twice daily (CrCl 15 to 30 mL/min); the 110 mg dose in PAUSE is not among them.",
          "src": [
            "L3",
            "L4",
            "A2"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Enrollment",
          "value": "3640 screened and 3007 (82.6%) enrolled at 23 sites in Canada, the United States and Europe, August 2014 to July 2018: 1257 apixaban, 668 dabigatran, 1082 rivaroxaban.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Design",
          "value": "Prospective management cohort with 3 DOAC cohorts, not randomized: the authors considered a randomized design but judged no suitable comparator management existed. Outcomes were adjudicated blind to cohort, procedure bleeding risk and drug levels.",
          "src": [
            "C2",
            "C3"
          ]
        },
        {
          "label": "Protocol adherence",
          "value": "159 (5.3%) deviated from the interruption protocol, 202 (6.7%) from the resumption protocol and 22 (0.7%) were lost to follow-up, leaving 2624 (87.3%) for the per-protocol analysis.",
          "src": [
            "C4"
          ]
        },
        {
          "label": "Statistics",
          "value": "987 patients per cohort for 80% power (1-sided, .05) to exclude a 2% major-bleeding rate at an expected 1%, raised by 10% to 1097. The dabigatran cohort fell short of this as dabigatran use declined during the study.",
          "src": [
            "C5",
            "LM2"
          ]
        }
      ],
      "funding": {
        "text": "Canadian Institutes of Health Research and the Heart and Stroke Foundation of Canada, with CanVECTOR network support; Aniara-Hyphen Biomed gave the anti–factor Xa and dilute thrombin time assays in kind. The funders had no role in design, conduct, analysis or the manuscript.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "No comparator group: the study reports event rates with one standardized protocol, and the authors explain that no suitable alternative management existed to randomize against.",
          "src": [
            "C2"
          ]
        },
        {
          "text": "Edoxaban users were not included, so the results are not generalizable to edoxaban; patients with VTE were also not included.",
          "src": [
            "LM2"
          ]
        },
        {
          "text": "The 50 ng/mL residual-level cut point was not established, and most patients were White.",
          "src": [
            "LM2"
          ]
        },
        {
          "text": "The dabigatran cohort was smaller than planned (668 vs 987), although the authors judge it sufficient for the study hypotheses.",
          "src": [
            "LM2",
            "C5",
            "C1"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Table 1",
        "quote": "Apixaban Cohort (n = 1257) | Dabigatran Cohort (n = 668) | Rivaroxaban Cohort (n = 1082) ... Age, mean (SD), y | 73.1 (9.15) | 72.4 (9.9) | 72.0 (9.3) ... Male | 805 (64.0) | 458 (68.6) | 725 (67.0) ... White | 1204 (95.8) | 654 (97.9) | 1045 (96.6) ... CHADS 2 a | 2.1 (1.3) | 2.2 (1.3) | 2.0 (1.3) ... CHADS 2 –VA 2 Sc b | 3.5 (1.7) | 3.5 (1.6) | 3.3 (1.6) ... Active cancer d | 105 (8.3) | 57 (8.5) | 107 (9.9) ... Creatinine clearance, ml/min e | 77.9 (32.0) | 85.9 (35.7) | 82.2 (32.8) ... Lower-dose DOAC regimen f | 252 (20.0) | 248 (37.1) | 181 (16.7) ... Aspirin | 156 (12.4) | 98 (14.7) | 99 (9.1) ... P2Y 12 inhibitor g | 12 (0.9) | 7 (1.0) | 11 (1.0) ... High bleeding risk | 406 (32.3) | 228 (34.1) | 373 (34.5) ... Neuraxial | 103 (8.2) | 57 (8.5) | 70 (6.5) ... e Based on Cockroft-Gault formula. f Apixaban 2.5 mg twice daily, or dabigatran etexilate 110 mg twice daily, or rivaroxaban 15 mg daily."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Methods section (Patients)",
        "quote": "adults (aged ≥18 years) with AF who were long-term users of apixaban (5 mg or 2.5 mg twice daily), dabigatran etexilate (150 mg or 110 mg twice daily), or rivaroxaban (20 mg or 15 mg daily) ... Patients were excluded if they fit 1 or more of the following criteria: creatinine clearance (CrCl) level less than 25 ml/min for apixaban users or CrCl level less than 30 ml/min for dabigatran or rivaroxaban users"
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Table 3",
        "quote": "Apixaban (n = 1257) | Dabigatran Etexilate (n = 668) | Rivaroxaban (n = 1082) ... Major bleeding a |  |  | No. (%) | 17 (1.35) | 6 (0.90) | 20 (1.85) 1-Sided 95% CI | 0-2.00 | 0-1.73 | 0-2.65 P value | .051 | .02 | .36 Arterial thromboembolism b , c |  |  | No. (%) | 2 (0.16) | 4 (0.60) | 4 (0.37) 1-Sided 95% CI | 0-0.48 | 0-1.33 | 0-0.82 P value | <.001 | .03 | .001 Secondary Death |  |  | No. (%) | 3 (0.24) | 3 (0.45) | 3 (0.28) 2-Sided 95% CI | 0.08-0.70 | 0.15-1.31 | 0.09-0.81 Myocardial infarction |  |  | No. (%) | 1 (0.08) | 0 (0) | 0 (0) ... Deep vein thrombosis |  |  | No. (%) | 2 (0.16) | 1 (0.15) | 0 (0) ... Pulmonary embolism |  |  | No. (%) | 4 (0.32) | 1 (0.15) | 1 (0.09) ... Clinically relevant nonmajor bleeding |  |  | No. (%) | 21 (1.67) | 13 (1.95) | 26 (2.4) 2-Sided 95% CI | 1.10-2.54 | 1.14-3.30 | 1.65-3.50 Minor bleeding |  |  | No. (%) | 54 (4.3) | 38 (5.69) | 62 (5.73) ... c All episodes of arterial thromboembolism were ischemic stroke."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Results section (Study Outcomes, per-protocol analysis)",
        "quote": "In the secondary analysis of patients who adhered to the DOAC therapy interruption and resumption protocols, the 30-day postoperative rate of major bleeding was 1.2% (95% CI, 0%-1.89%) in the apixaban cohort, 1.0% (95% CI, 0%-1.93%) in the dabigatran cohort, and 1.69% (95% CI, 0%-2.53%) in the rivaroxaban cohort. The rate of arterial thromboembolism was 0.19% (95% CI, 0%-0.56%) in the apixaban cohort, 0.50% (95% CI, 0%-1.25%) in the dabigatran cohort, and 0.42% (95% CI, 0%-0.94%) in the rivaroxaban cohort"
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Results section (Study Outcomes, residual anticoagulant level)",
        "quote": "Preoperative DOAC treatment levels were measured for 2541 patients (84.5%) ... The proportion of patients with a level less than 50 ng/mL was 90.5% in the apixaban cohort, 95.1% in the dabigatran cohort, and 96.8% in the rivaroxaban cohort. Among 1007 patients who had a high–bleeding-risk procedure, 832 (82.6%) had anticoagulant measurements, of whom the proportion with a residual anticoagulant level less than 50 ng/mL was 98.8%. The proportion of patients with a residual anticoagulant level of 30 to 49.9 ng/mL in the high–bleeding-risk procedure group was 4.8% in the apixaban cohort, 0.55% in the dabigatran cohort, and 14.0% in the rivaroxaban cohort."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Table 4",
        "quote": "Low bleeding risk No. (%) | 851 (67.7) | 440 (65.9) | 709 (65.5) 30-d Postoperative rate of major bleeding, % (95% CI) | 0.59 (0-1.20) | 0.91 (0-2.01) | 1.27 (0-2.17) High bleeding risk No. (%) | 406 (32.3) | 228 (34.1) | 373 (34.5) 30-d Postoperative rate of major bleeding, % (95% CI) | 2.96 (0-4.68 | 0.88 (0-2.62) | 2.95 (0-4.76)"
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Discussion section",
        "quote": "When the findings were assessed according to procedure-associated high– and low–bleeding risk, rates of major bleeding appeared to be higher among patients with a high–bleeding-risk procedure in the apixaban and rivaroxaban cohorts."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Abstract (Interventions) and Methods section (Procedures)",
        "quote": "The DOAC regimens were omitted for 1 day before a low–bleeding-risk procedure and 2 days before a high–bleeding-risk procedure. ... Patients using dabigatran with a CrCl level less than 50 mL/min had longer interruption intervals to account for renal dependence of dabigatran clearance. ... After the operation, DOAC regimens were resumed 1 day (approximately 24 hours) after a low–bleeding-risk procedure and 2 to 3 days (48-72 hours) after a high–bleeding-risk procedure, provided that hemostasis was achieved."
      },
      {
        "id": "D3",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Methods section (Procedures)",
        "quote": "Patients at high risk for venous thromboembolism could receive a prophylactic dose of heparin after the operation until DOAC therapy resumption."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Table 2",
        "quote": "Apixaban |  |  |  |  |  |  | Low bleeding risk (n = 851) | 1 (1-1) | 39.3 (37.4-41.5) | 819 (96.24) | 1 (1-1) | 22.2 (19.3-31.9) | 745 (87.5) | 16 (1.9) High bleeding risk (n = 406) | 2 (2-2) | 63.8 (61-67 | 378 (93.1) | 3 (2-4) | 67.8 (45.1-91.4) | 399 (98.3) | 133 (32.8) Dabigatran etexilate, CrCl ≥50 mL/min |  |  |  |  |  |  | Low bleeding risk (n = 386) | 1 (1-1) | 39.7 (38-41.9) | 368 (95.34) | NA | NA | NA | NA High bleeding risk (n = 202) | 2 (2-2) | 63.2 (61.5-67.2) | 187 (92.57) | NA | NA | NA | NA Dabigatran, CrCl <50 mL/min |  |  |  |  |  |  | Low bleeding risk (n = 54) | 2 (2-2) | 64.4 (62-66) | 50 (92.59) | NA | NA | NA | NA High bleeding risk (n = 26) | 4 (4-4) | 110.2 (108.3-112.7) | 22 (84.62) | NA | NA | NA | NA ... High bleeding risk (n = 228) | NA | NA | NA | 3 (2-3) | 66.4 (45.1-81.4) | 227 (99.6) | 85 (37.3) Rivaroxiban |  |  |  |  |  |  | Low bleeding risk (n = 709) | 1 (1-1) | 48 (40.7-51) | 674 (95.06) | 1 (1-1) | 25 (20.8-33.5) | 641 (90.41) | 8 (1.13) High bleeding risk (n = 373) | 2 (2-2) | 72 (65.6-75) | 350 (93.83) | 3 (2-4) | 69.4 (46.4-94) | 370 (99.2) | 131 (35.1)"
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Results section (Patients)",
        "quote": "We screened 3640 patients from August 1, 2014, through July 31, 2018, from 23 clinical sites in Canada, the United States, and Europe ... Of these patients, 3007 (82.6%) were enrolled and were included in the primary analysis: 1257 (41.8%) in the apixaban cohort, 668 (22.2%) in the dabigatran cohort, and 1082 (36.0%) in the rivaroxaban cohort"
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Methods section (Study Design and Oversight)",
        "quote": "PAUSE is a prospective management study involving DOAC-treated patients with AF who required anticoagulant therapy interruption for elective surgery or procedure. Patients were separated into 3 cohorts on the basis of DOAC used (apixaban, dabigatran, or rivaroxaban) ... A randomized clinical trial design was considered to assess the proposed (experimental) management but was not adopted because no alternative strategy existed that would be suitable as a comparator (control) management."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Methods section (Procedures; Clinical Outcomes and Residual Anticoagulant Level)",
        "quote": "Blood samples were taken from patients just before the procedure to measure their residual anticoagulant level, but these results were not available for clinical use. ... were independently adjudicated by a committee that was blinded to the DOAC cohort, procedure bleeding risk, and preoperative DOAC treatment levels."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Results section (Perioperative Anticoagulant Management)",
        "quote": "Of the 3007 patients in the primary analysis cohort (≥1 dose interrupted), 159 (5.3%) deviated from the DOAC therapy interruption protocol, 202 (6.7%) deviated from the DOAC therapy resumption protocol, and 22 (0.7%) were lost to follow-up, leaving 2624 patients (87.3%) to be included in the per protocol analysis."
      },
      {
        "id": "C5",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Methods section (Study Hypothesis and Sample Size Determination)",
        "quote": "The required sample size was 987 patients per DOAC cohort, which provided 80% power at the .05 significance level (1-sided) to detect a proportion that was lower than 2% for major bleeding. ... based on an expected rate of 1% ... The number of patients per DOAC cohort was increased by 10% (to 1097) to anticipate cancelled operations and patients lost to follow-up."
      },
      {
        "id": "LM2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Discussion section (Limitations and Strengths)",
        "quote": "Third, the dabigatran cohort did not reach the expected sample size, owing to the decrease in dabigatran use compared with other DOAC regimens during the study, but the number of patients accrued was sufficient to address the study hypotheses in this cohort. Fourth, patients using edoxaban tosylate were not included as the drug was not available for clinical use when the PAUSE study started, and the results are not generalizable to this DOAC. Fifth, the 50 ng/mL cut point used in this study to define a clinically important residual preoperative DOAC level was not established, and further study is needed to assess a correlation between preoperative DOAC treatment levels and bleeding. Sixth, most patients included were white, and additional studies are needed in nonwhite populations. Seventh, patients with venous thromboembolism, who represent a different study population, 36 were not included."
      },
      {
        "id": "LM3",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Discussion section (Limitations and Strengths)",
        "quote": "Second, although few patients (n = 230) received neuraxial anesthesia, in whom there was a concern about bleeding risk during the operation associated with an excessive residual anticoagulant level, the management of such patients was the same as all patients undergoing a high–bleeding-risk procedure (n = 1007)."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Article Information section (Funding/Support; Role of the Funder/Sponsor)",
        "quote": "Funding/Support: The PAUSE study was funded by grant 313156 from the Canadian Institutes of Health Research and grant G-14-0006136 from the Heart and Stroke Foundation of Canada. Additional support was provided by the CanVECTOR research network. In-kind support was obtained from Aniara-Hyphen Biomed, which provided the anti–factor Xa and dilute thrombin time assays. Role of the Funder/Sponsor: The funders had no role in the design and conduct of the study; collection, management, analysis, and interpretation of the data; preparation, review, or approval of the manuscript; and decision to submit the manuscript for publication."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Section 2.4",
        "quote": "2.4 Temporary Interruption for Surgery and Other Interventions ELIQUIS should be discontinued at least 48 hours prior to elective surgery or invasive procedures with a moderate or high risk of unacceptable or clinically significant bleeding [see Warnings and Precautions (5.2) ] . ELIQUIS should be discontinued at least 24 hours prior to elective surgery or invasive procedures with a low risk of bleeding or where the bleeding would be non-critical in location and easily controlled. Bridging anticoagulation during the 24 to 48 hours after stopping ELIQUIS and prior to the intervention is not generally required. ELIQUIS should be restarted after the surgical or other procedures as soon as adequate hemostasis has been established."
      },
      {
        "id": "L2",
        "doc": "label",
        "locus": "XARELTO label (DailyMed setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Section 2.4",
        "quote": "2.4 Discontinuation for Surgery and other Interventions If anticoagulation must be discontinued to reduce the risk of bleeding with surgical or other procedures, XARELTO should be stopped at least 24 hours before the procedure to reduce the risk of bleeding ... XARELTO should be restarted after the surgical or other procedures as soon as adequate hemostasis has been established"
      },
      {
        "id": "L3",
        "doc": "label",
        "locus": "PRADAXA label (DailyMed setid ba74e3cd-b06f-4145-b284-5fd6b84ff3c9, v48, effective 2025-06-25), Section 2 (Surgery and Other Interventions)",
        "quote": "Surgery and Other Interventions If possible, discontinue PRADAXA Capsules in adults 1 to 2 days (CrCl ≥ 50 mL/min) or 3 to 5 days (CrCl < 50 mL/min) before invasive or surgical procedures because of the increased risk of bleeding. Consider longer times for patients undergoing major surgery, spinal puncture, or placement of a spinal or epidural catheter or port"
      },
      {
        "id": "L4",
        "doc": "label",
        "locus": "PRADAXA label (DailyMed setid ba74e3cd-b06f-4145-b284-5fd6b84ff3c9, v48, effective 2025-06-25), Highlights (Dosage and Administration, 2.2)",
        "quote": "Reduction in Risk of Stroke and Systemic Embolism in Non-valvular AF CrCl > 30 mL/min: 150 mg twice daily CrCl 15 to 30 mL/min: 75 mg twice daily"
      },
      {
        "id": "C6",
        "doc": "main",
        "locus": "Main (PMC full text, PMC6686768), Methods section (Statistical Analysis)",
        "quote": "We hypothesized that, for each DOAC cohort, the PAUSE management would be associated with a 1% rate of major bleeding (with the upper limit of the 1-sided 95% CI to exclude a 2% rate) and a 0.5% rate of arterial thromboembolism (with the upper limit of the 1-sided 95% CI to exclude a 1.5% rate)."
      }
    ]
  },
  "periop2": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 69.2 vs 70.1 years (placebo vs dalteparin).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Men",
          "value": "65.9% vs 63.1%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Weight",
          "value": "Mean 84.9 vs 86.6 kg.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Indication",
          "value": "Atrial fibrillation only 76.3% vs 81.6%; mechanical valve 23.7% vs 18.4% (P=0.01). Overall 20.7% had a mechanical valve, and 32.8% of them also had AF.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Stroke risk (AF patients)",
          "value": "Mean CHADS2 2.5 vs 2.4; overall average 2.42, with 41.2% scoring 3.0 or higher.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Prior stroke or TIA",
          "value": "25.2% vs 20.2% (P=0.02).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Hypertension and diabetes",
          "value": "Hypertension 78.0% vs 82.3%; diabetes 29.1% vs 31.1%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Heart failure",
          "value": "18.6% vs 15.8%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Antiplatelet use",
          "value": "Aspirin 24.5% overall; other antiplatelet agents 1.7%.",
          "src": [
            "A2"
          ]
        },
        {
          "label": "Procedure bleeding risk",
          "value": "890 had a high-bleeding-risk procedure (359 placebo, 531 dalteparin); endoscopic procedures were the most common in that group (129 vs 132).",
          "src": [
            "S1"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "Outcomes at 90 days (Table 4: day 30, post hoc)",
          "arms": [
            "No postoperative bridging (placebo)",
            "Postoperative dalteparin"
          ],
          "unit": "no. (%); 650 vs 820 patients",
          "comparisons": [
            "Risk difference, % (95% CI); P"
          ],
          "rows": [
            {
              "label": "Major thromboembolism (primary)",
              "values": [
                "8 (1.2)",
                "8 (1.0)"
              ],
              "effects": [
                "−0.3 (−1.3 to 0.8); P=0.64"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Ischemic stroke",
              "values": [
                "3 (0.5)",
                "1 (0.1)"
              ],
              "effects": [
                "P=0.33"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Transient ischemic attack",
              "values": [
                "0",
                "1 (0.1)"
              ],
              "effects": [
                "P=1"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Venous thromboembolism",
              "values": [
                "2 (0.3)",
                "3 (0.4)"
              ],
              "effects": [
                "P=1"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Vascular death",
              "values": [
                "3 (0.5)",
                "0"
              ],
              "effects": [
                "P=0.09"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "All deaths",
              "values": [
                "8 (1.2)",
                "6 (0.7)"
              ],
              "effects": [
                "−0.5 (−1.5 to 0.5); P=0.33"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major bleeding (primary safety)",
              "values": [
                "13 (2.0)",
                "11 (1.3)"
              ],
              "effects": [
                "−0.7 (−2.0 to 0.7); P=0.32"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Clinically relevant nonmajor bleeding",
              "values": [
                "25 (3.9)",
                "50 (6.1)"
              ],
              "effects": [
                "2.3 (0.1 to 4.5); P=0.05"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Trivial bleeding",
              "values": [
                "16 (2.5)",
                "22 (2.7)"
              ],
              "effects": [
                "P=0.79"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major thromboembolism or major bleeding",
              "values": [
                "21 (3.2)",
                "19 (2.3)"
              ],
              "effects": [
                "−0.9 (−2.6 to 0.8); P=0.28"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major thromboembolism by day 30 (post hoc)",
              "values": [
                "8 (1.2)",
                "3 (0.4)"
              ],
              "effects": [
                "−0.9 (−1.8 to 0.1); P=0.06"
              ],
              "src": [
                "E2"
              ]
            }
          ],
          "note": "Risk differences are dalteparin minus placebo as printed in Tables 3 and 4. Major thromboembolism combined ischemic stroke, TIA, symptomatic MI, peripheral embolism, valve thrombosis, VTE and vascular death. The symptomatic MI row prints 3 (0.4) for 650 placebo patients and 3 (0.5) for 820 dalteparin patients, which looks transposed, so it is left out here. The venous thromboembolism row is shown as printed, but Table 3 gives 3 placebo events in the atrial fibrillation subgroup against 2 in the whole placebo group, so the two rows cannot both be right.",
          "noteSrc": [
            "E1",
            "E2"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Atrial fibrillation (496 vs 670)",
          "value": "Major thromboembolism 8 (1.6%) vs 7 (1.0%), risk difference −0.6 (−1.9 to 0.8); major bleeding 10 (2.0%) vs 10 (1.5%).",
          "src": [
            "E1"
          ]
        },
        {
          "label": "Mechanical valve, with or without AF (154 vs 150)",
          "value": "Major thromboembolism 0 vs 1 (0.7%), risk difference 0.7 (−0.6 to 2.0); major bleeding 3 (2.0%) vs 1 (0.7%).",
          "src": [
            "E1"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Clinically relevant nonmajor bleeding (harm)",
          "value": "About 44 patients given postoperative dalteparin for one extra clinically relevant nonmajor bleed (crude, Table 3; P=0.05, borderline). No NNT is given for thromboembolism or major bleeding because neither difference was significant.",
          "src": [
            "N1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "Before the procedure (both groups)",
          "text": "Warfarin was stopped five days before. Every patient received dalteparin 200 IU/kg subcutaneously 72 and 48 hours before and 100 IU/kg 24 hours before the procedure (maximum 18 000 IU).",
          "src": [
            "D1"
          ]
        },
        {
          "label": "After the procedure (randomized)",
          "text": "Dalteparin or placebo started the morning after the procedure, at least 12 hours after it. High-bleeding-risk procedures: 5000 IU daily (prophylactic); low-bleeding-risk procedures: 200 IU/kg daily (maximum 18 000 IU). Both continued for at least four doses and until the INR was above 1.9. Warfarin was resumed the evening of the procedure at twice the usual daily dose for the first day.",
          "src": [
            "D1"
          ]
        },
        {
          "label": "As given",
          "text": "Low-bleeding-risk patients averaged 15 142 vs 15 256 IU/day and high-bleeding-risk patients 5047 vs 5024 IU/day; 96.9% vs 96.1% started on day +1.",
          "src": [
            "D2"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "The FRAGMIN label lists unstable angina and non-Q-wave MI prophylaxis, DVT prophylaxis, extended VTE treatment in adults with cancer, and pediatric VTE treatment; perioperative bridging is not among its listed indications.",
          "src": [
            "L1"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Enrollment",
          "value": "1677 consented and 1471 were randomized after the procedure (821 dalteparin, 650 placebo) at 10 sites in Canada and India, February 2007 to March 2016. One dalteparin patient withdrew right after randomization.",
          "src": [
            "C1",
            "A2"
          ]
        },
        {
          "label": "Randomization error",
          "value": "A programming error assigned all AF low-bleeding-risk patients at two leading sites to dalteparin; it was corrected with 80% placebo / 20% dalteparin allocation for that group. A test for interaction before vs after the correction gave P=0.67.",
          "src": [
            "C2",
            "C3"
          ]
        },
        {
          "label": "Design",
          "value": "Double-blind, placebo-controlled; study drug prepared by local pharmacists not involved in care; central blinded adjudication.",
          "src": [
            "F1",
            "LM1"
          ]
        },
        {
          "label": "Sample size",
          "value": "1773 planned (1612 plus 10% for loss), assuming 3.1% major thromboembolism with placebo and a 2% minimum important difference. Stopped early for funding limits and falling enrollment as DOACs replaced warfarin in AF.",
          "src": [
            "C4"
          ]
        }
      ],
      "funding": {
        "text": "Canadian Institutes of Health Research (CIHR-MCT79607); Pfizer supplied the study drug and had no role in design, conduct, analysis or the manuscript.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "Full sample size was not reached, and the observed thromboembolism rate (about 1.0%) was far below the 3.1% assumed.",
          "src": [
            "LM1",
            "LM2"
          ]
        },
        {
          "text": "Mechanical-valve patients were few, with one major thromboembolic event, which occurred in the dalteparin arm.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "Every patient received preoperative dalteparin, so the trial does not test omitting bridging before the procedure.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "Patients with a mechanical valve plus prior stroke or TIA, or with multiple mechanical valves, were excluded.",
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
        "locus": "Main (PMC full text, PMC8188228), Table 1",
        "quote": "Age (years), mean (SD) | 69.7 (12.3) | 69.2 (12.9) | 70.1 (11.9) | 0.19 ... Male sex | 946 (64.3) | 428 (65.9) | 518 (63.1) | 0.27 ... Weight (kg), mean (SD) | 85.9 (22.9) | 84.9 (22.5) | 86.6 (23.3) | 0.15 ... Prosthetic mechanical valve | 305 (20.7) | 154 (23.7) | 151 (18.4) | 0.01 ... Atrial fibrillation only | 1166 (79.3), n=1471 | 496 (76.3) | 670 (81.6), n=821 | 0.01 ... CHADS 2 (atrial fibrillation only), mean (SD) | 2.4 (1.2), n=1166 | 2.5 (1.2), n=496 | 2.4 (1.1), n=670 | 0.01 ... Congestive heart failure | 251 (17.1) | 121 (18.6) | 130 (15.8) | 0.16 ... Hypertension | 1183 (80.4) | 507 (78.0) | 676 (82.3) | 0.04 ... Diabetes mellitus | 444 (30.9) | 189 (29.1) | 255 (31.1) | 0.41 ... Stroke or transient ischaemic attack | 330 (22.4) | 164 (25.2) | 166 (20.2) | 0.02"
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC8188228), Results section (Patients)",
        "quote": "The mean age was 69.7 years, 64.3% were men, 79.3% had atrial fibrillation, and 20.7% had mechanical valves (32.8% of patients with mechanical valves also had atrial fibrillation). One patient with a mechanical valve who was assigned to dalteparin withdrew consent immediately after randomisation before receiving the study drug. The average CHADS 2 score was 2.42 and 41.2% had a score of 3.0 or higher. Aspirin was being taken by 24.5% of patients while 1.7% of patients took other antiplatelet agents."
      },
      {
        "id": "S1",
        "doc": "supp",
        "locus": "Supplementary appendix (BMJ open-access supplement, PMC8188228), Section S2 (Surgeries or Procedures by Category and Type, part A)",
        "quote": "Major or high-bleeding risk Placebo Dalteparin surgery/procedure (n=359) (n=531) (n=890) ... Endoscopic Procedure 129 132"
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC8188228), Table 3",
        "quote": "No bridging (n=650) | Bridging (n=820) | P value | Risk difference (95% CI) | No bridging (n=496) | Bridging (n=670) | P value | Risk difference (95% CI) | No bridging (n=154) | Bridging (n=150) | P value | Risk difference (95% CI) Primary Major thromboembolism* | 8 (1.2) | 8 (1.0) | 0.64 | −0.3 (−1.3 to 0.8) | | 8 (1.6) | 7 (1.0) | 0.39 | −0.6 (−1.9 to 0.8) | | 0 | 1 (0.7) | 0.49 | 0.7 (−0.6 to 2.0) Secondary Ischaemic stroke | 3 (0.5) | 1 (0.1) | 0.33 | ... Transient ischaemic attack | 0 | 1 (0.1) | 1 | ... Symptomatic myocardial infarction | 3 (0.4) | 3 (0.5) | 1 | ... Venous thromboembolism | 2 (0.3) | 3 (0.4) | 1 | ... Vascular death | 3 (0.5) | 0 | 0.09 | ... All deaths | 8 (1.2) | 6 (0.7) | 0.33 | −0.5 (−1.5 to 0.5) | ... Major bleeding | 13 (2.0) | 11 (1.3) | 0.32 | −0.7 (−2.0 to 0.7) | | 10 (2.0) | 10 (1.5) | 0.49 | −0.5 (−2.1 to 1.0) | | 3 (2.0) | 1 (0.7) | 0.62 | −1.3 (−3.8 to 1.3) Clinically relevant non-major bleeding | 25 (3.9) | 50 (6.1) | 0.05 | 2.3 (0.1 to 4.5) | ... Trivial bleeding | 16 (2.5) | 22 (2.7) | 0.79 | ... Major thromboembolism or major bleeding | 21 (3.2) | 19 (2.3) | 0.28 | −0.9 (−2.6 to 0.8) ... Major thromboembolism—any one of first seven secondary outcomes: ischaemic stroke, transient ischaemic attack, symptomatic myocardial infarction, peripheral embolism, valve thrombosis, venous thromboembolism (pulmonary embolism or deep vein thrombosis), or vascular death."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC8188228), Table 4",
        "quote": "Study outcomes for whole study population at 30 days. Data are numbers (%) Outcome | No bridging (n=650) | Bridging (n=820) | P value | Risk difference (95% CI) Major thromboembolism | 8 (1.2) | 3 (0.4) | 0.06 | −0.9 (−1.8 to 0.1)"
      },
      {
        "id": "N1",
        "doc": "arithmetic",
        "locus": "Derived from Table 3 (Main, PMC8188228)",
        "quote": "Clinically relevant non-major bleeding | 25 (3.9) | 50 (6.1) | 0.05 | 2.3 (0.1 to 4.5)",
        "arithmetic": "50/820 = 6.10%; 25/650 = 3.85%; 6.10 − 3.85 = 2.25 percentage points; 100/2.25 = 44.4 (about 44). Crude 90-day proportions, not from the paper."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC8188228), Methods section (Procedures)",
        "quote": "Warfarin was discontinued five days before the procedure (day 0); that is, five doses were held ( fig 1 ). All patients were given dalteparin 200 IU/kg subcutaneously (a therapeutic dose) 72 and 48 hours before the procedure and 100 IU/kg 24 hours before the procedure. The maximum dose of dalteparin was 18 000 IU. Warfarin was resumed the evening of the procedure at twice the usual daily dose for the first day and then according to the INR result. ... Patients were randomised to receive dalteparin or placebo, which started the day after the procedure, in the morning, at least 12 hours after the procedure. ... were given dalteparin at 5000 IU (a prophylactic dose) or placebo subcutaneously every day for at least four doses and until the INR was greater than 1.9. ... received dalteparin at 200 IU/kg (maximum dose of 18 000 IU) subcutaneously or placebo for at least four days and until the INR was greater than 1.9."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC8188228), Table 2",
        "quote": "Patients who started LMWH day +1 | 630 (96.9) | 789 (96.1) | 0.70 ... Patients at low risk who received postoperative LMWH dose | 284 | 287 | — No of doses, mean (SD) | 5.5 (2.0) | 5.5 (2.2) | 0.84 Average dose per day, mean (SD) | 15 142 (3224) | 15 256 (3167) | 0.60 ... Patients at high risk who received postoperative LMWH dose | 356 | 520 | — No of doses, mean (SD) | 5.5 (2.2) | 5.3 (1.9) | 0.05 Average dose per day, mean (SD) | 5047 (685) | 5024 (568) | 0.61"
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC8188228), Results section (Patients)",
        "quote": "Figure 2 shows that 1677 patients provided informed consent between February 2007 and March 2016 at 10 sites in Canada and India. Subsequently 1471 patients were randomised after the procedure, 821 to dalteparin and 650 to placebo."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC8188228), Results section (randomisation imbalance)",
        "quote": "This imbalance was because of a programming error that led to all patients in the atrial fibrillation and low bleeding risk group being assigned to dalteparin after the procedure at the two sites that were also leading in recruitment rates. ... the randomisation programme for these two sites was amended to correct for this imbalance; for the affected group, 80% of patients were allocated to placebo and 20% to dalteparin."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main (PMC full text, PMC8188228), Results section (analysis of randomisation error)",
        "quote": "The model for the primary outcome was fit with an interaction between the treatment effect before and after the correction. The interaction was not statistically significant (P=0.67), meaning we found no evidence that treatment effect differed before and after the correction."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main (PMC full text, PMC8188228), Methods section (Statistical analysis)",
        "quote": "we expected 3.1% of patients in the control arm to have major thromboembolism (postoperative bridging). 6 The minimum clinically important difference was a 2% absolute difference ... To achieve these standards we required a sample size of 1612. ... Consequently, the sample size was increased by 10% to 1773. The study was stopped early because of funding limitations and declining enrolment due to the widespread use of direct oral anticoagulants rather than warfarin for atrial fibrillation."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC8188228), Methods section (Study design)",
        "quote": "PERIOP2 was a randomised, double blind, placebo controlled trial. ... The study was funded by the Canadian Institute of Health Research (CIHR-MCT79607) and had support from Pfizer in the form of the study drug. ... Pfizer did not have any role in the design or conduct of the study, analysis of the data, or preparation of the manuscript. The study drugs (dalteparin or placebo) were prepared in each local centre by pharmacists not involved in the patient’s care."
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC8188228), Discussion section (Strengths and limitations of the study)",
        "quote": "Central blinded adjudication was performed by investigators not involved in the care of study patients. Our study also has limitations. Firstly, we did not achieve the full sample size ... Secondly, the total number of patients with mechanical heart valves was relatively low ... Also, the rate of major thromboembolism in this subgroup was very low, with only one event, and that patient was in the bridging arm. ... Thirdly, all of our patients had bridging with dalteparin before the procedure. ... Finally, because we excluded patients with mechanical heart valves and a history of stroke or transient ischaemic attack, or those with multiple mechanical valves, the results from this study should not be applied to those patients."
      },
      {
        "id": "LM2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC8188228), Discussion section",
        "quote": "were similar for the dalteparin and placebo groups at approximately 1.0%, which was lower than the anticipated 3.1% based on our pilot study."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "FRAGMIN label (DailyMed setid 23527b8b-9b28-4e6d-9751-33b143975ac7, v29, effective 2026-12-08), Highlights (Indications and Usage, 1.1 to 1.5)",
        "quote": "indicated for • Prophylaxis of ischemic complications of unstable angina and non-Q-wave myocardial infarction ( 1.1 ) • Prophylaxis of deep vein thrombosis (DVT) in abdominal surgery, hip replacement surgery or medical patients with severely restricted mobility during acute illness ( 1.2 ) • Extended treatment of symptomatic venous thromboembolism (VTE) to reduce the recurrence in adult patients with cancer. In these patients, the FRAGMIN therapy begins with the initial VTE treatment and continues for six months ( 1.3 ) • Treatment of symptomatic venous thromboembolism (VTE) to reduce the recurrence in pediatric patients from birth (gestational age at least 35 weeks) ( 1.4 ) • Limitations of Use FRAGMIN is not indicated for the acute treatment of VTE ( 1.5 )"
      }
    ]
  },
  "timing": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 78.4 vs 78.3 years (early vs delayed).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Women",
          "value": "46.0% vs 46.3%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "AF history",
          "value": "Previously known 49.6% vs 48.6%; the rest diagnosed on admission.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Prior stroke",
          "value": "17.6% vs 17.4%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Diabetes",
          "value": "18.0% vs 20.8%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Independent before stroke",
          "value": "91.6% vs 93.2%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Stroke severity",
          "value": "Admission NIHSS mean 6.2 vs 5.9, median 4 in both (overall range 0 to 26).",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Reperfusion",
          "value": "Thrombolysis 29.3% vs 27.4%; thrombectomy 14.4% vs 12.8%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Prior anticoagulation",
          "value": "27.0% overall were on oral anticoagulation before admission (warfarin 6.9% vs 7.8%).",
          "src": [
            "A1",
            "A2"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "Outcomes at 90 days (intention-to-treat)",
          "arms": [
            "Early start (≤4 days)",
            "Delayed start (5–10 days)"
          ],
          "unit": "% (no. where reported); 450 vs 438 patients",
          "comparisons": [
            "Risk difference (95% CI)"
          ],
          "rows": [
            {
              "label": "Ischemic stroke, symptomatic ICH or death (primary)",
              "values": [
                "31 (6.89)",
                "38 (8.68)"
              ],
              "effects": [
                "−1.79% (−5.31% to 1.74%); P noninferiority=0.004; superiority not shown"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Ischemic stroke",
              "values": [
                "3.11",
                "4.57"
              ],
              "effects": [
                "−1.46% (−3.98% to 1.07%)"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Symptomatic intracerebral hemorrhage",
              "values": [
                "None",
                "None"
              ],
              "effects": [
                "—"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "All-cause death",
              "values": [
                "4.67",
                "5.71"
              ],
              "effects": [
                "−1.04% (−3.96% to 1.88%)"
              ],
              "src": [
                "E2"
              ]
            },
            {
              "label": "Major bleeding, first 28 days",
              "values": [
                "7",
                "3"
              ],
              "effects": [
                "Not tested"
              ],
              "src": [
                "E3"
              ]
            },
            {
              "label": "Primary outcome, per-protocol (421 vs 398)",
              "values": [
                "28 (6.65)",
                "30 (7.54)"
              ],
              "effects": [
                "−0.89% (−4.41% to 2.63%); P noninferiority=0.0384"
              ],
              "src": [
                "E4"
              ]
            }
          ],
          "note": "Three of the 10 major bleeds were intracerebral hemorrhages that did not meet the symptomatic definition (2 early, 1 delayed). No patient was lost to 90-day follow-up.",
          "noteSrc": [
            "E3",
            "C1"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Prespecified subgroups",
          "value": "The primary outcome was consistent across all prespecified subgroups (age, sex, prior AF, diabetes, prior stroke or TIA, admission drugs, stroke severity, reperfusion). The forest plot (Figure 6) is an image without extractable numbers.",
          "src": [
            "S1",
            "S2"
          ]
        },
        {
          "label": "Thrombectomy and NIHSS above 15",
          "value": "The authors note signs of possible harm with early start only in these small groups and call subgroup findings hypothesis-generating.",
          "src": [
            "S2"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Randomized within 72 hours of onset to start at 4 days or less, or at 5 to 10 days. Drug choice and start day within the window were left to the physician. Mean start was 66.8 hours (day 3) vs 116.8 hours (day 5); 17 patients never started (4 vs 13).",
          "src": [
            "D1",
            "D2"
          ]
        },
        {
          "label": "Drugs used",
          "text": "Apixaban 54.9% vs 54.8%, dabigatran 27.8% vs 25.1%, edoxaban 3.3% vs 3.7%, rivaroxaban 13.1% vs 13.5%. The paper does not report doses.",
          "src": [
            "D2"
          ]
        },
        {
          "label": "Current U.S. label (apixaban, most used)",
          "text": "ELIQUIS AF dosing is 5 mg twice daily, or 2.5 mg twice daily with at least two of age 80 or older, weight 60 kg or less, serum creatinine 1.5 mg/dL or higher. No start-time comparison was drawn from the labels.",
          "src": [
            "L1"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Enrollment",
          "value": "888 randomized (450 early, 438 delayed) at 34 of 72 Swedish stroke units, April 2, 2017 to December 30, 2020, using the Swedish Stroke Register for enrollment, randomization and follow-up.",
          "src": [
            "C1",
            "C2"
          ]
        },
        {
          "label": "Design",
          "value": "Registry-based, open-label, blinded-endpoint noninferiority trial; noninferiority margin 3% (absolute).",
          "src": [
            "C2",
            "C3"
          ]
        },
        {
          "label": "Sample size",
          "value": "Planned 1451 per group, set at 3000 total, assuming a 12% event rate. After a 1-year extension collided with COVID-19, the steering committee stopped the trial without knowledge of outcome data.",
          "src": [
            "C3",
            "LM1"
          ]
        },
        {
          "label": "Representativeness",
          "value": "Compared with 9063 nonrandomized registry patients, TIMING patients were similar in age, sex, prior stroke and severity, but more often independent, newly diagnosed and given reperfusion therapy.",
          "src": [
            "C4"
          ]
        }
      ],
      "funding": {
        "text": "Swedish Research Council (reference 2015-00881); a pragmatic investigator-initiated, publicly funded study.",
        "src": [
          "F1",
          "LM2"
        ]
      },
      "limitations": [
        {
          "text": "Enrolled 888 of a planned 3000 patients before the steering committee stopped the trial without knowledge of outcome data; the observed primary rates (6.89% and 8.68%) were lower than the 12% assumed when the 3% margin was set.",
          "src": [
            "C3",
            "LM1",
            "C1",
            "E1"
          ]
        },
        {
          "text": "No brain imaging data (infarct size) were collected, so timing cannot be related to infarct size.",
          "src": [
            "LM2"
          ]
        },
        {
          "text": "Few patients had severe strokes or thrombectomy, the small groups in which the authors note signs of possible harm with early start and call subgroup findings hypothesis-generating.",
          "src": [
            "S2"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Table (Baseline Characteristics), p.1060 (PDF p.5)",
        "quote": "78.4 (10.1) 78.3 (9.7) ... Female sex, n (%) 207 (46.0) 203 (46.3) ... Previously known 223 (49.6) 213 (48.6) ... Prior stroke 79 (17.6) 76 (17.4) ... Diabetes 81 (18.0) 91 (20.8) ... Activities of daily living-independent before 412 (91.6) 408 (93.2) ... Warfarin 31 (6.9) 34 (7.8) ... Mean (SD) 6.2 (5.8) 5.9 (5.9) ... Median (interquartile range) 4 (2–9) 4 (2–8) ... Thrombolysis 132 (29.3) 120 (27.4) ... Thrombectomy 65 (14.4) 56 (12.8)"
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Results section, p.1059",
        "quote": "Before hospitalization, 240 (27.0%) had oral anticoagulation ... Median and mean admission NIHSS scores were 4 (range, 0–26) and 6.1 (SD, 5.9), respectively."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Abstract (Results)",
        "quote": "The primary outcome occurred in 31 patients (6.89%) assigned to early initiation and in 38 patients (8.68%) assigned to delayed ... initiation (absolute risk difference, −1.79% [95% CI, −5.31% to 1.74%]; P noninferiority =0.004)."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Results section, p.1060",
        "quote": "Ischemic stroke rates were 3.11% in the early group and 4.57% in the delayed group, with a risk difference of –1.46% (95% CI, −3.98% to 1.07%) for early versus delayed treatment start. No patient experienced a symptomatic intracerebral hemorrhage in either of the study groups during 90 days of follow-up. All-cause mortality rates were 4.67% in the early group and 5.71% in the delayed group (risk difference, −1.04% [95% CI, −3.96% to 1.88%] for early versus delayed treatment start)."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Results section, p.1060",
        "quote": "During the first 28 days after randomization, 10 major bleeding events occurred: 7 in the early and 3 in the delayed treatment group. Three of these events were intracerebral hemorrhages not fulfilling the symptom criteria in the outcome definition: 2 cases of hemorrhagic transformation in the early group ... and 1 case of hemorrhagic transformation in the delayed treatment group"
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Results section, p.1060",
        "quote": "The per-protocol–treated population (Figure 1 ) consisted of 819 patients (92.2% of the intention-to-treat population). The primary outcome was observed in 28 (6.65%) of the 421 patients receiving early treatment and in 30 (7.54%) of the 398 patients receiving delayed treatment (risk difference, −0.89% [95% CI, −4.41% to 2.63%]; P noninferiority =0.0384)."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Methods section (Statistical Analyses) and Results section, p.1060",
        "quote": "The subgroups were based on age, sex, prior atrial fibrillation, prior diabetes, prior stroke or transient ischemic attack, drugs (antihypertensive, antithrombotic) on admission, stroke severity, and reperfusion therapy. ... The primary outcome of ischemic stroke, intracranial hemorrhages, or all-cause mortality at 90 days was consistent across all prespecified subgroups (Figure 6 )."
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Discussion section",
        "quote": "Signs of potential harm with early initiation of ... were implied only in the small groups of patients who underwent thrombectomy or had admission NIHSS scores >15, that is, patients with more severe ischemic strokes. ... which reinforces that any subgroup findings should be interpreted as hypothesis generating"
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Abstract (Methods)",
        "quote": "Within 72 hours from stroke onset, patients were randomized to early (≤4 days) or delayed (5–10 days) ... initiation"
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Results section, p.1059–1060",
        "quote": "initiated 66.8 hours (SD, 31.5 hours), that is, on day 3, after stroke onset in the early group and 116.8 hours (SD, 36.5 hours), that is, on day 5, after stroke onset in the delayed group. In total, 17 patients did not start ... treatment: 4 in the early and 13 in the delayed group (Figure 1 ). The choice of ... which was at the discretion of the treating physician, in the early and delayed groups was apixaban in 54.9% and 54.8%, dabigatran in 27.8% and 25.1%, edoxaban in 3.3% and 3.7%, and rivaroxaban in 13.1% and 13.5% of the patients, respectively."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Results section, p.1059",
        "quote": "From April 2, 2017, to December 30, 2020, 888 patients were randomly assigned to early (n=450) or delayed (n=438) start of ... treatment (Figure 1 ). Patients were followed up and assessed for the primary end point at 90 days, and no patients were lost to follow-up."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Methods section",
        "quote": "open-label, noninferiority, randomized controlled study in 34 of 72 stroke units in Sweden ( Table S1 ). We used the Swedish Stroke Register for enrollment, randomization, and follow-up."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Abstract (Methods) and Methods section (Statistical Analyses)",
        "quote": "was a registry-based, randomized, noninferiority, open-label, blinded end-point study at 34 stroke units ... The proportion of events of the primary composite variable at 90 days was assumed to be 12% in both treatment regimens. The absolute noninferiority margin was set to 3%. ... a sample size of 1451 patients per group was considered to be sufficient ... we conservatively set the sample size to 3000 patients."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Results section, p.1059",
        "quote": "The 9063 patients in the nonrandomized observational cohort registered in the Swedish Stroke Register ... The baseline characteristics of the randomized TIMING study patients were similar to those of these observational cohorts in terms of age, sex, prior stroke, and stroke severity, but independence in activities of daily living, newly diagnosed atrial fibrillation, and use of reperfusion therapy were more common in the randomized TIMING study patients."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Sources of Funding section, p.1064",
        "quote": "The study was funded by the Swedish Research Council (reference 2015-00881)."
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Discussion section",
        "quote": "A limitation was the smaller-than-preplanned study population. ... To enable enrollment of more patients, the steering committee decided to prolong the recruitment period for 1 year, but unfortunately, this coincided with the coronavirus disease 2019 (COVID-19) pandemic ... Thus, the steering committee deemed it impossible to reach the originally planned sample size during the pandemic and, without knowledge of outcome data, terminated the study."
      },
      {
        "id": "LM2",
        "doc": "main",
        "locus": "Main (open access, PMC9648987; Circulation 2022;146:1056–1066), Discussion section",
        "quote": "The lack of brain imaging data may also be considered a limitation. ... were not considered feasible in this pragmatic investigator-initiated and public-funded study."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Section 2.1 (Recommended Dose in Adult Patients)",
        "quote": "The recommended dose of ELIQUIS for most patients is 5 mg taken orally twice daily. The recommended dose of ELIQUIS is 2.5 mg twice daily in patients with at least two of the following characteristics: • age greater than or equal to 80 years • body weight less than or equal to 60 kg • serum creatinine greater than or equal to 1.5 mg/dL"
      }
    ]
  },
  "axadia-afnet-8": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 74.7 vs 74.8 years (apixaban vs phenprocoumon).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Men",
          "value": "64.6% vs 75.5%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Body-mass index",
          "value": "Mean 28.0 vs 29.2.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Stroke risk",
          "value": "Mean CHA2DS2-VASc 4.50 vs 4.54.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Bleeding risk",
          "value": "Mean HAS-BLED 4.25 vs 4.15.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Time on dialysis",
          "value": "Median 853 vs 1072 days since first dialysis.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Heart disease",
          "value": "Heart valve disease 56.3% vs 38.8%; previous MI 18.8% vs 24.5%; NYHA class III 31.3% vs 18.4%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Prior anticoagulation",
          "value": "Previous VKA therapy 52.1% vs 63.3%.",
          "src": [
            "A2"
          ]
        },
        {
          "label": "Aspirin",
          "value": "33.3% vs 34.7%.",
          "src": [
            "A1"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "Outcomes over a median follow-up of 429 vs 506 days",
          "arms": [
            "Apixaban 2.5 mg BID",
            "Phenprocoumon"
          ],
          "unit": "patients with events, no. (%); 48 vs 49 patients",
          "comparisons": [
            "HR (95% CI) or P"
          ],
          "rows": [
            {
              "label": "Primary safety composite (all-cause death, major or clinically relevant nonmajor bleeding)",
              "values": [
                "22 (45.8)",
                "25 (51.0)"
              ],
              "effects": [
                "HR 0.931 (95% CI 0.525–1.651); P noninferiority 0.157"
              ],
              "src": [
                "E1",
                "E2"
              ]
            },
            {
              "label": "Primary safety composite, on treatment",
              "values": [
                "18 (37.5)",
                "18 (36.7)"
              ],
              "effects": [
                "HR 1.046 (95% CI 0.544–2.012); P noninferiority 0.297"
              ],
              "src": [
                "E1",
                "E2"
              ]
            },
            {
              "label": "Efficacy composite (MI, ischemic stroke, all-cause death, DVT or PE)",
              "values": [
                "10 (20.8)",
                "15 (30.6)"
              ],
              "effects": [
                "HR 0.764 (95% CI 0.343–1.700); P=0.5080"
              ],
              "src": [
                "E1",
                "E3"
              ]
            },
            {
              "label": "Major bleeding",
              "values": [
                "5 (10.4)",
                "6 (12.2)"
              ],
              "effects": [
                "P=1.0"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Clinically relevant nonmajor bleeding",
              "values": [
                "10 (20.8)",
                "9 (18.4)"
              ],
              "effects": [
                "P=0.8026"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "All-cause death",
              "values": [
                "9 (18.8)",
                "12 (24.5)"
              ],
              "effects": [
                "P=0.7820"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Cardiovascular death",
              "values": [
                "7 (14.6)",
                "5 (10.2)"
              ],
              "effects": [
                "P=0.5529"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Myocardial infarction",
              "values": [
                "2 (4.2)",
                "3 (6.1)"
              ],
              "effects": [
                "P=1.0"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Ischemic stroke or TIA",
              "values": [
                "0",
                "1 (2.0)"
              ],
              "effects": [
                "P=1.0"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Shunt thrombosis",
              "values": [
                "6 (12.5)",
                "3 (6.1)"
              ],
              "effects": [
                "P=0.3173"
              ],
              "src": [
                "E1"
              ]
            }
          ],
          "note": "No DVT or PE occurred in either group. The Results text and Table 2 both report 26 patients (26.8%) with an efficacy event, but the group counts are 10 and 15, which sum to 25; the group counts are shown. Event rates per 100 patient-years: primary safety 36.1 vs 36.6; all-cause death 14.8 vs 17.6; efficacy 16.4 vs 22.0.",
          "noteSrc": [
            "E1",
            "E3",
            "E4",
            "E2"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Per-protocol (1 patient excluded)",
          "value": "Primary safety HR 0.895 (95% CI 0.501–1.599); P noninferiority 0.130.",
          "src": [
            "E2"
          ]
        },
        {
          "label": "Exploratory per-protocol (switches and inclusion violations excluded)",
          "value": "HR 0.941 (95% CI 0.518–1.710); P noninferiority 0.176.",
          "src": [
            "E2"
          ]
        },
        {
          "label": "Prior thromboembolism and anticoagulant-naive strata",
          "value": "Patients without prior thromboembolism looked like the main analysis; the prior-thromboembolism stratum had low power and a slight shift toward VKA (all P >0.05).",
          "src": [
            "E2",
            "S1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Apixaban 2.5 mg BID for every patient, against phenprocoumon to INR 2.0 to 3.0. The steering committee chose 2.5 mg in December 2013 after an unpublished simulation projected higher exposure with 5 mg BID.",
          "src": [
            "D1"
          ]
        },
        {
          "label": "Current U.S. label",
          "text": "ELIQUIS AF dosing is 5 mg BID, or 2.5 mg BID with at least two of: age 80 or older, weight 60 kg or less, serum creatinine 1.5 mg/dL or higher. For ESRD on intermittent hemodialysis, the label says the usual dose gives concentrations similar to ARISTOTLE, that clinical studies did not enroll these patients, and that it is not known whether outcomes are similar.",
          "src": [
            "L1",
            "L2"
          ]
        },
        {
          "label": "Difference",
          "text": "A dialysis patient without two dose-reduction criteria would get 5 mg BID under the label; AXADIA tested only 2.5 mg BID. The authors cite RENAL-AF pharmacokinetic data that 2.5 mg BID in dialysis gives plasma levels like 5 mg BID with normal kidney function.",
          "src": [
            "L1",
            "D2"
          ]
        }
      ],
      "ttr": {
        "text": "Median TTR in the phenprocoumon group was 50.7% (range 0 to 100%; Rosendaal method). Three of 49 never reached INR 2 to 3, and 14 of 49 had TTR above 66%. On apixaban, 44 of 48 took doses per protocol and 4 missed more than 20%.",
        "src": [
          "T1",
          "T2"
        ]
      },
      "conduct": [
        {
          "label": "Enrollment",
          "value": "108 screened and 97 randomized (48 apixaban, 49 phenprocoumon) at 39 German sites, June 15, 2017 to May 31, 2022. The trial ended at its planned maximum duration on July 31, 2022.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Design",
          "value": "PROBE design: open-label treatment with central, blinded event adjudication. Randomization was stratified for prior ischemic stroke and prior oral anticoagulation.",
          "src": [
            "C2",
            "LM1"
          ]
        },
        {
          "label": "Sample size",
          "value": "First planned at 222 patients for superiority; amended in 2020 to 108 for noninferiority (64 events, 80% power, margin HR 1.25). Only 48 of the 64 events accrued.",
          "src": [
            "C3",
            "LM1"
          ]
        }
      ],
      "funding": {
        "text": "Funded by Bristol Myers Squibb and Pfizer; the sponsor was AFNET (Atrial Fibrillation Network). The funders did not influence design, conduct or interpretation.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "Missed noninferiority (one-sided P 0.1567) because the trial fell short of planned patients and events; the authors estimate 177 safety events would have been needed.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "Phenprocoumon TTR was low (50.7%), which the authors list as a limitation that may also reflect usual VKA care in dialysis.",
          "src": [
            "T1",
            "LM2"
          ]
        },
        {
          "text": "Only the 2.5 mg BID apixaban dose was tested, not the 5 mg BID that the U.S. label allows in dialysis.",
          "src": [
            "D1",
            "L2"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main (open access, PMC9875840; Circulation 2023;147:296–309), Table 1, p.301 (PDF p.6)",
        "quote": "Characteristics All patients (n=97) Apixaban (n=48) Phenprocoumon (n=49) P value* Male sex, n (%) 68 (70.1) 31 (64.6) 37 (75.5) 0.2399 ... Mean (SD) 74.7 (7.9) 74.7 (8.1) 74.8 (7.9) ... Mean (SD) 28.6 (6.1) 28.0 (5.8) 29.2 (6.4) ... Heart valve disease, n (%) 46 (47.4) 27 (56.3) 19 (38.8) 0.0848 Previous MI, n (%) 21 (21.7) 9 (18.8) 12 (24.5) 0.4926 ... Class III 24 (24.7) 15 (31.3) 9 (18.4) ... CHA2DS2-VASc risk score 0.7856‡ Mean (SD) 4.52 (1.55) 4.50 (1.62) 4.54 (1.49) ... HAS-BLED risk score 0.7269‡ Mean (SD) 4.20 (1.02) 4.25 (1.02) 4.15 (1.03) ... Days since first dialysis Mean (SD) 1687 (2117) 1553 (1329) 1815 (2673) 0.4925‡ Median (Q1 and Q3) 962 (363–2147) 853 (371–2643) 1072 (301–1816) ... Aspirin 33 (34.0) 16 (33.3) 17 (34.7) 0.8875"
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main (open access, PMC9875840; Circulation 2023;147:296–309), Table 1 (continued), p.302 (PDF p.7)",
        "quote": "Previous VKA therapy 56 (57.7) 25 (52.1) 31 (63.3) 0.2650"
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main (open access, PMC9875840; Circulation 2023;147:296–309), Table 2, p.303 (PDF p.8)",
        "quote": "Patients with events All patients (n=97) Apixaban (n=48) Phenprocoumon (n=49) P value Follow-up time, d 0.3360* ... Median (Q1 and Q3) 462 (253–702) 429 (174–702) 506 (289–702) ... Composite primary safety outcome, n (%)† 47 (48.5) 22 (45.8) 25 (51.0) 0.1567NI ... On-treatment events 36 (37.1) 18 (37.5) 18 (36.7) 0.2970NI ... Composite primary efficacy outcome, n (%)‡ 26 (26.8) 10 (20.8) 15 (30.6) 0.5080LR ... Major bleeding 11 (11.3) 5 (10.4) 6 (12.2) 1.0Exact ... Clinically relevant nonmajor bleeding 19 (19.6) 10 (20.8) 9 (18.4) 0.8026Exact ... All-cause mortality 21 (22.7) 9 (18.8) 12 (24.5) 0.7820LR ... Cardiovascular mortality 12 (13.4) 7 (14.6) 5 (10.2) 0.5529Exact Myocardial infarction 5 (5.2) 2 (4.2) 3 (6.1) 1.0Exact Ischemic stroke/TIA 1 (1.0) 0 1 (2.0) 1.0Exact Deep vein thrombosis 0 0 0 NE Pulmonary embolism 0 0 0 NE Shunt thrombosis 9 (9.3) 6 (12.5) 3 (6.1) 0.3173Exact"
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main (open access, PMC9875840; Circulation 2023;147:296–309), Results section (Primary Safety Outcome)",
        "quote": "The event rate for the composite primary safety outcome in all patients was 36.4 (apixaban 36.1 versus VKA 36.6) per 100 patient-years. ... The Cox proportional hazard model for the primary safety outcome incorporating all events estimated an HR of 0.931 (95% CI, 0.525–1.651). ... This translates into a noninferiority P value of P noninferiority =0.157. ... The predefined PP analysis (1 patient excluded because of low CHA 2 DS 2 -VASc risk [<2] at inclusion) showed a consistent result (HR, 0.895 [95% CI, 0.501–1.599]; P noninferiority = 0.130). ... The exploratory sensitivity PP analysis showed a consistent result (HR, 0.941 [95% CI, 0.518–1.710]; P noninferiority = 0.176; Table S1 ) ... The Cox proportional hazard model for the on-treatment analysis of the primary safety outcome results in an HR of 1.046 (95% CI, 0.544–2.012; P noninferiority = 0.297). The predefined stratified analyses with regard to previous thromboembolism and anticoagulation-naïve patients showed that without previous thromboembolism in the patient’s medical history, apixaban had a similar profile as in the main analysis. Interpretation of the strata with previous thromboembolism was restricted by low power but showed a slight shift of the HR toward favoring VKA (all P >0.05; see Table S1 )."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main (open access, PMC9875840; Circulation 2023;147:296–309), Results section (Primary Efficacy Outcome)",
        "quote": "Overall, 26 patients (26.8%) exhibited at least 1 efficacy event (Table 2 ). Of these, 10 events occurred on apixaban treatment and 15 events occurred on VKA treatment. ... The event rate for the composite primary efficacy outcome in all patients was 20.1 (apixaban 16.4 versus VKA 22.0) per 100 patient-years. ... The Cox proportional hazard model of all events estimated an HR of 0.764 (95% CI, 0.343–1.700; P =0.5080)."
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main (open access, PMC9875840; Circulation 2023;147:296–309), Results section (Primary Safety Outcome)",
        "quote": "The event rate for all-cause mortality in all patients was 16.2 (apixaban 14.8 versus VKA 17.6) per 100 patient-years."
      },
      {
        "id": "S1",
        "doc": "supp",
        "locus": "Supplemental Material (open access, PMC9875840), Supplemental Table S1 (primary and stratified analysis of the primary safety outcome)",
        "quote": "Supplemental Table S1: Primary and stratified analysis of the primary safety outcome (all"
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main (open access, PMC9875840; Circulation 2023;147:296–309), Methods section (Research Hypothesis)",
        "quote": "The primary goal of this study was to compare the safety of apixaban (2.5 mg BID) with VKA therapy (target range, INR of 2.0 to 3.0). ... An unpublished pharmacokinetic simulation projected that taking 5 mg BID would lead to higher apixaban exposure, and the lower dose of 2.5 mg BID would lead to a slightly lower apixaban exposure compared with individuals without kidney disease. These considerations, in conjunction with the general high rate of ischemic and bleeding events in hemodialysis, led the steering committee in December 2013 to decide to use apixaban (2.5 mg BID) in the study."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main (open access, PMC9875840; Circulation 2023;147:296–309), Discussion section (Comparison With Other Trials and Studies)",
        "quote": "RENAL-AF provided pharmacokinetic data from the patients on hemodialysis receiving 2.5 mg BID and 5 mg BID, which shows that the dosage of 2.5 mg BID, as chosen in AXADIA–AFNET 8, was associated with identical plasma levels (steady-state area under the curve, 0 to 12) compared with individuals with normal kidney function receiving 5 mg BID."
      },
      {
        "id": "T1",
        "doc": "main",
        "locus": "Main (open access, PMC9875840; Circulation 2023;147:296–309), Results section (Quality of Anticoagulation)",
        "quote": "The TTR was calculated by the Rosendaal method. ... Of 48 patients randomized to apixaban, 44 adhered to the intake of medication according to protocol; 4 patients missed >20% of the apixaban doses during the therapy. ... The median time in target range (TTR) in patients randomized to VKA was 50.7% (range, 0 to 100%; Table S3 ). Three of the 49 patients randomized to VKA never reached the INR target range (INR, 2 to 3) during the study; 14 of 49 patients achieved a TTR >66% during the study."
      },
      {
        "id": "T2",
        "doc": "supp",
        "locus": "Supplemental Material (open access, PMC9875840), Supplemental Table S3 (Quality of oral anticoagulation), p.5",
        "quote": "Apixaban 0/48 44/48 ... Phenprocomoun 0/49 14/49 0.507 (range: 0-1)"
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main (open access, PMC9875840; Circulation 2023;147:296–309), Results section",
        "quote": "Between June 15, 2017, and May 31, 2022, a total of 108 patients were screened in 39 sites throughout Germany. Of these, 97 patients were randomized to treatment with either apixaban (n=48) or VKA (n=49; Figure 1 ). ... The trial was terminated at the planned maximum duration on July 31, 2022."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main (open access, PMC9875840; Circulation 2023;147:296–309), Methods section (Patients, Study Design, and Randomization)",
        "quote": "The randomization was stratified by 2 conditions: first, patients with a previous ischemic stroke who met the above criteria were included after >3 months ... Second, randomization was stratified for previous OAC therapy at baseline (anticoagulation-naïve)."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main (open access, PMC9875840; Circulation 2023;147:296–309), Methods section (Statistics; Sample Size and Power Calculation)",
        "quote": "H 0 non inferiority : hazard ration (HR) ≥1.25 versus H 1 non inferiority : HR <1.25 ... AXADIA–AFNET 8 was planned to show noninferiority of the primary safety outcome with 80% power with 64 events. ... 108 patients were planned to be recruited. At the study start in June 2017, the sample size calculation originally included 222 patients to reach a sufficient power for the superiority null hypothesis. After a blind review of recruitment and event rates in 2020, and in view of newly published data, 21 the sample size was changed by an amendment"
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main (open access, PMC9875840; Circulation 2023;147:296–309), Methods section (trial oversight) and Sources of Funding section",
        "quote": "The responsible sponsor of the trial was Kompetenznetz Vorhofflimmern eV (AFNET [Atrial Fibrillation Network]; www.kompetenznetz-vorhofflimmern.de ), Muenster, Germany. ... AXADIA–AFNET8 was financed by Bristol Myers Squibb (Munich, Germany) and Pfizer (Berlin, Germany). The funders did not influence the design, conduct, or interpretation of the trial."
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main (open access, PMC9875840; Circulation 2023;147:296–309), Discussion section (Strengths and Weaknesses)",
        "quote": "Careful capture of events and central, blind adjudication of events in a rigorous PROBE design is another strength of the data. ... but the study was stopped after reaching the maximal defined duration, observing 48 of the planned 64 events. Because of failure to reach the calculated number of patients and events, our study missed the predefined noninferiority margin for apixaban to VKA regarding safety in the full analysis set (1-sided P noninferiority =0.1567) ... a total of 177 patients (instead of 64) with a relevant safety event would have been necessary to achieve a CI that would have been able to prove noninferiority."
      },
      {
        "id": "LM2",
        "doc": "main",
        "locus": "Main (open access, PMC9875840; Circulation 2023;147:296–309), Discussion section (Strengths and Weaknesses)",
        "quote": "The TTR in the VKA arm was lower (50.7%) than the TTR in large ... trials testing anticoagulation in patients not on hemodialysis. This low TTR is a limitation of the trial but also seems to reflect the usual quality of VKA therapy in patients with AF on hemodialysis"
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Section 2.1 (Recommended Dose in Adult Patients)",
        "quote": "The recommended dose of ELIQUIS for most patients is 5 mg taken orally twice daily. The recommended dose of ELIQUIS is 2.5 mg twice daily in patients with at least two of the following characteristics: • age greater than or equal to 80 years • body weight less than or equal to 60 kg • serum creatinine greater than or equal to 1.5 mg/dL"
      },
      {
        "id": "L2",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Section 8.6 (Renal Impairment)",
        "quote": "Patients with End-Stage Renal Disease on Dialysis Clinical efficacy and safety studies with ELIQUIS did not enroll patients with end-stage renal disease (ESRD) on dialysis. In patients with ESRD maintained on intermittent hemodialysis, administration of ELIQUIS at the usually recommended dose [see Dosage and Administration (2.1) ] will result in concentrations of apixaban and pharmacodynamic activity similar to those observed in the ARISTOTLE study [see Clinical Pharmacology (12.3) ] . It is not known whether these concentrations will lead to similar stroke reduction and bleeding risk in patients with ESRD on dialysis as was seen in ARISTOTLE."
      }
    ]
  },
  "canvas": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Median 64 vs 62 years (DOAC vs LMWH); 47% vs 36% were 65 or older.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Female",
          "value": "55% vs 56%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Race",
          "value": "Black 12% vs 13%; White 86% vs 85%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Index event",
          "value": "PE with or without DVT 58% vs 56%; DVT alone 41% vs 41%; found on imaging rather than by symptoms 38% vs 44%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Cancer",
          "value": "Metastatic disease 70% vs 68%; highly thrombogenic tumor (pancreas, lung, esophagus, ovary) 34% vs 32%; gastrointestinal primary 35% vs 35%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Central venous catheter",
          "value": "54% vs 57%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Platelets",
          "value": "Below 100 000/μL in 12% vs 15% (eligibility floor 50 000/μL).",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Performance status",
          "value": "Patient-reported ECOG 2 or higher in 18% vs 17%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Albumin",
          "value": "Below 3.5 g/dL in 33% vs 31%.",
          "src": [
            "A1"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "Outcomes at 6 months (as-treated, cumulative incidence)",
          "arms": [
            "DOAC (n=330)",
            "LMWH (n=308)"
          ],
          "unit": "%",
          "comparisons": [
            "Difference (2-sided 95% CI, post hoc)"
          ],
          "rows": [
            {
              "label": "Recurrent nonfatal VTE (primary)",
              "values": [
                "6.1",
                "8.8"
              ],
              "effects": [
                "−2.7 (−6.8 to 1.4); 1-sided 95% CI upper bound 0.7, below the 3% margin"
              ],
              "src": [
                "E1",
                "E2"
              ]
            },
            {
              "label": "Death",
              "values": [
                "21.5",
                "18.4"
              ],
              "effects": [
                "3.1 (−3.1 to 9.3)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Restricted mean survival time (180-day truncation), days",
              "values": [
                "161",
                "164"
              ],
              "effects": [
                "−3 (−9 to 4)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Major bleeding (CTCAE grade 3 or higher)",
              "values": [
                "5.2",
                "5.6"
              ],
              "effects": [
                "−0.4 (−3.9 to 3.1); did not meet the noninferiority criterion"
              ],
              "src": [
                "E1",
                "E3"
              ]
            },
            {
              "label": "Clinically relevant nonmajor bleeding (grade 2)",
              "values": [
                "5.8",
                "2.6"
              ],
              "effects": [
                "3.2 (0.1 to 6.3)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Minor bleeding (grade 1)",
              "values": [
                "8.0",
                "11.4"
              ],
              "effects": [
                "−3.5 (−8.1 to 1.1)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Any serious adverse event",
              "values": [
                "36.0",
                "38.7"
              ],
              "effects": [
                "−2.7 (−10.2 to 4.8)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Taking assigned anticoagulant at 6 months",
              "values": [
                "70.9",
                "59.4"
              ],
              "effects": [
                "11.5 (4.1 to 18.8)"
              ],
              "src": [
                "E4"
              ]
            }
          ],
          "note": "The paper reports cumulative-incidence percentages only and states that absolute numbers of events are not presented. The prespecified intervals are 1-sided; the 2-sided CIs come from post hoc analyses. The clinically relevant nonmajor bleeding 2-sided CI excludes zero (1-sided −100 to 5.8), and the authors report no statistically significant prespecified secondary outcome. 6% (20/338) of patients assigned to LMWH switched to warfarin.",
          "noteSrc": [
            "E1",
            "E4",
            "P1"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Highly thrombogenic tumors",
          "value": "Recurrent VTE 9.0% vs 12.2% (difference −3.3%, 95% CI −11.7% to 5.1%).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Central venous catheter",
          "value": "6.2% vs 9.1% (−2.9%, −8.4% to 2.6%).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Platelets 150/μL or lower (as printed)",
          "value": "6.9% vs 10.8% (−3.9%, −11.5% to 3.7%).",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Age 65 or older",
          "value": "3.9% vs 10.9% (−7.0%, −13.6% to −0.4%).",
          "src": [
            "S1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial",
          "text": "Within 14 days of randomization, physicians chose any DOAC or LMWH and decided doses and interruptions; the LMWH group could also receive fondaparinux. Patients stopping injections could switch to warfarin with INR 2 to 3.",
          "src": [
            "D1"
          ]
        },
        {
          "label": "Drugs used",
          "text": "DOAC group: apixaban 58.5%, rivaroxaban 37.0%, dabigatran 2.7%, edoxaban 1.8%. LMWH group: enoxaparin 89.9%, fondaparinux 7.5%, dalteparin 2.6%.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Current U.S. labels",
          "text": "ELIQUIS for DVT or PE: 10 mg twice daily for 7 days, then 5 mg twice daily. XARELTO: 15 mg twice daily with food for 21 days, then 20 mg once daily with food. The paper does not report the DOAC doses used; dosing was left to treating physicians.",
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
          "value": "811 consented at 67 U.S. Alliance centers, December 2016 to April 2020: 671 randomized (335 DOAC, 336 LMWH) and 140 in a nonrandomized preference cohort. 638 started assigned treatment (330 vs 308) and formed the primary as-treated analysis. Final follow-up November 15, 2020.",
          "src": [
            "C1",
            "C2"
          ]
        },
        {
          "label": "Design",
          "value": "Unblinded pragmatic effectiveness trial; events were reported by treating physicians and centrally reviewed using electronic health records, with recurrent VTE adjudicated without knowledge of assignment.",
          "src": [
            "C2",
            "C3"
          ]
        },
        {
          "label": "Sample size",
          "value": "750 planned (assumed 5.0% vs 7.5% recurrence), cut to 670 in May 2020. In April 2020 the DSMB stopped randomization because of COVID-19 and a published apixaban-vs-dalteparin trial. Noninferiority margin 3%, 1-sided α .05.",
          "src": [
            "C4"
          ]
        }
      ],
      "funding": {
        "text": "Patient-Centered Outcomes Research Institute (PCORI) award CER-1503-29805; sponsor Alliance Foundation Trials LLC. PCORI had no role in design, conduct, analysis or the manuscript.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "Open-label; some patients got a different anticoagulant before randomization (up to 30 days after diagnosis).",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "Lower adherence with LMWH could have biased results toward noninferiority, and the trial lacked power for superiority.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "Asian and Hispanic patients were under-represented; VTE could not be separated from cancer as a cause of death.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "The Methods say treating physicians were blinded to group assignment, but the Limitations say participants and physicians were not blinded.",
          "src": [
            "C5",
            "LM1"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Table 1",
        "quote": "Characteristics | Direct oral anticoagulants (n = 330) | Low-molecular-weight heparin (n = 308) Age, median (IQR), y | 64 (56-70) | 62 (54-68) Aged ≥65 y, No. (%) | 155 (47) | 111 (36) Sex, No. (%) | | Female | 181 (55) | 172 (56) ... Black or African American | 39 (12) | 38 (13) ... White | 277 (86) | 255 (85) ... ≥2 | 58 (18) | 53 (17) Presence of highly thrombogenic tumor, No. (%) f | 113 (34) | 99 (32) Presence of indwelling central venous catheter, No. (%) | 179 (54) | 177 (57) Platelet count, /μL, No. (%) g | | <100 000 | 41 (12) | 47 (15) ... <3.5 | 109 (33) | 96 (31) ... Gastrointestinal | 115 (35) | 107 (35) ... Evidence of any metastatic disease, No. (%) j | 231 (70) | 210 (68) ... PE with or without DVT | 190 (58) | 174 (56) DVT alone | 134 (41) | 127 (41) ... Presentation detected on imaging | 127 (38) | 137 (44) ... f Highly thrombogenic tumors: pancreas, lung, esophagus, and ovarian."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Methods section (Eligibility Criteria)",
        "quote": "Additional eligibility criteria were a platelet count of 50 000/μL or greater and a creatinine clearance of 15 mL/min/1.75 m 2 or greater within 7 days of enrollment."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Table 2 and footnote a",
        "quote": "Recurrent nonfatal VTE, % c | 6.1 | 8.8 | −2.7 | −100 to 0.7 | −6.8 to 1.4 Secondary outcomes Death, % | 21.5 | 18.4 | 3.1 | −100 to 8.3 | −3.1 to 9.3 Restricted mean survival time, d d | 161 | 164 | −3 | −8 to 180 | −9 to 4 Bleeding, % | | | | | Major bleeding e | 5.2 | 5.6 | −0.4 | −100 to 2.5 | −3.9 to 3.1 Clinically relevant nonmajor bleeding f | 5.8 | 2.6 | 3.2 | −100 to 5.8 | 0.1 to 6.3 Minor bleeding g | 8.0 | 11.4 | −3.5 | −100 to 0.4 | −8.1 to 1.1 Other prespecified outcomes Adverse events (safety end point), % | | | | | Any serious adverse events h | 36.0 | 38.7 | −2.7 | −100 to 3.6 | −10.2 to 4.8 ... The outcomes are not binary events but possibly censored time-to-event outcomes, and therefore, absolute numbers of events are not presented. ... d A truncation time of 180 days was used for calculation of the restricted mean survival time ... e Major bleeding was defined as grade ≥3 on the National Cancer Institute’s CTCAE version 5.0 ... f Clinically significant nonmajor bleeding was defined as grade 2 on the CTCAE version 5.0. g Minor bleeding was defined as grade 1 on the CTCAE version 5.0."
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Results section (Primary Outcome: Recurrent VTE)",
        "quote": "At the fourth interim analysis on March 25, 2020, the upper bound of the 1-sided 95% RCI was below the noninferiority threshold of 3.0% ... recurrent VTE had occurred in 6.1% of participants treated with a DOAC and 8.8% of participants treated with LMWH (difference, −2.7%; 1-sided 95% CI, −100% to 0.7%), meeting criterion for noninferiority"
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Results section (Bleeding)",
        "quote": "Major bleeding occurred in 5.2% of the DOAC group and 5.6% of the LMWH group (difference, −0.4%; 1-sided 95% CI, −100% to 2.5%), which did not meet the prespecified criterion for noninferiority"
      },
      {
        "id": "E4",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Results section (Other Prespecified Outcomes) and Table 3",
        "quote": "At 6 months, 70.9% and 59.4% of participants assigned to DOACs and LMWH, respectively, were still taking their assigned anticoagulant (difference, 11.5%; 2-sided 95% CI, 4.1%-18.8%). Of those assigned to LMWH, 6% (20/338) transitioned to warfarin therapy."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Results section (Subgroup Analyses)",
        "quote": "Among participants with highly thrombogenic tumors, the cumulative incidence of recurrent VTE at 6 months was 9.0% for patients in the DOAC group and 12.2% in the LMWH group (difference, −3.3%; 2-sided 95% CI, −11.7% to 5.1%). Among participants with an indwelling central venous catheter, recurrent VTE occurred in 6.2% in the DOAC group and 9.1% in the LMWH group (difference, −2.9%; 2-sided 95% CI, −8.4% to 2.6%). Among patients with a baseline platelet count of 150/μL or lower, recurrent VTE occurred in 6.9% in the DOAC group and 10.8% in the LMWH group (difference, −3.9%; 2-sided 95% CI, −11.5% to 3.7%). Among participants aged 65 years or older, recurrent VTE occurred in 3.9% in the DOAC group and 10.9% in the LMWH group (difference, −7.0%; 2-sided 95% CI, −13.6% to −0.4%)"
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Methods section (Study Intervention and Trial Procedures)",
        "quote": "Within 14 days of randomization, physicians selected and prescribed any DOACs or LMWH based on availability, formulary preference, insurance coverage, drug metabolism, or drug-drug interactions. ... The LMWH group could receive either LMWH or fondaparinux. Decisions about drug doses and temporary discontinuation of anticoagulation were made by the treating physicians ( Supplement 1 ). Participants randomized to LMWH who opted to discontinue treatment due to dissatisfaction with injections were offered warfarin therapy titrated to attain an international normalized ratio of 2 to 3."
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Results section (Trial Participants)",
        "quote": "Between December 2016 and April 2020, 811 patients provided written informed consent, including 671 for randomization and 140 for the preference cohort. All participants completed 6-month follow-up. Final follow-up occurred on November 15, 2020. Among the 671 randomized participants, 638 (95.1%) received at least 1 dose of study medication and were included in the primary analysis. Of 335 who were randomized to a DOAC, 330 (98.5%) had at least 1 dose of study drug, and of 336 randomized to LMWH, 308 (91.7%) had at least 1 dose of study drug ( Figure 1 ). Of those randomized to a DOAC, 58.5% received apixaban, 37.0% rivaroxaban, 2.7% dabigatran, and 1.8% edoxaban. Of those randomized to LMWH, 89.9% received enoxaparin, 7.5% fondaparinux, and 2.6% dalteparin."
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Methods section (Trial Design; Trial Oversight)",
        "quote": "conducted at 67 US member centers of the Alliance for Clinical Trials in Oncology research network. ... This unblinded pragmatic effectiveness study included a randomized cohort and a preference cohort. ... Treating physicians reported VTE events, bleeding, deaths, and serious adverse events prospectively. These events were centrally reviewed and adjudicated using electronic health records."
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Methods section (Primary Outcome)",
        "quote": "Data on recurrent VTE were ascertained by treating clinicians based on imaging studies revealing a new thrombus and adjudicated by investigators without knowledge of assigned treatment."
      },
      {
        "id": "C4",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Methods section (Sample Size Calculation)",
        "quote": "The original power calculation determined that 750 patients were needed for the primary outcome population to provide 93% power for noninferiority and 80% for superiority testing, at a 1-sided α = .05, assuming that the recurrent VTE event rates at 6 months for DOACs and LMWH were 5.0% and 7.5%, respectively. The COVID-19 pandemic impaired enrollment and the protocol was amended in May 2020 to reduce the sample size from 750 to 670 ... In April 2020, the data and safety monitoring board made the decision to stop randomization due to the COVID-19 pandemic and because a clinical trial was published demonstrating noninferiority for apixaban compared with dalteparin ... The prespecified noninferiority margin was 3% for the cumulative event rate at 6 months"
      },
      {
        "id": "C5",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Methods section (Randomization)",
        "quote": "Treating physicians were blinded to group assignment."
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Article Information section (Funding/Support; Role of the Funder/Sponsor)",
        "quote": "Funding/Support: The trial was sponsored by Alliance Foundation Trials LLC and supported by a grant from the Patient-Centered Outcomes Research Institute (PCORI) (award CER-1503-29805). Role of the Funder/Sponsor: PCORI, the study funder, had no role in the design and conduct of the study; collection, management, analysis, and interpretation of the data; preparation, review, or approval of the manuscript; or decision to submit the manuscript for publication."
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Discussion section (Limitations)",
        "quote": "First, participants and physicians were not blinded to treatment assignment. Second, because participants were randomized within 30 days of a new VTE diagnosis, some were treated with different therapy before randomization. Third, in patients with advanced-stage cancer, it was not possible to distinguish VTE from cancer as the cause of death. Fourth, people of Asian race or Hispanic ethnicity were not well represented ... Sixth, lower adherence rates with LMWH could have biased results toward noninferiority of DOAC therapy. Seventh, the study lacked statistical power for superiority testing."
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Highlights (Dosage and Administration, 2.1)",
        "quote": "Treatment of DVT and PE: • The recommended dose is 10 mg taken orally twice daily for 7 days, followed by 5 mg taken orally twice daily. (2.1)"
      },
      {
        "id": "L2",
        "doc": "label",
        "locus": "XARELTO label (DailyMed setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Highlights (Dosage and Administration, 2.1)",
        "quote": "Treatment of DVT and/or PE : 15 mg orally twice daily with food for the first 21 days followed by 20 mg orally once daily with food for the remaining treatment ( 2.1 )"
      },
      {
        "id": "P1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC10265290; JAMA 2023;329(22):1924-1933), Methods section (Post Hoc Analyses)",
        "quote": "In post hoc analyses, analyses for the primary outcome, deaths, major bleeding, and minor bleeding were repeated calculating a 2-sided 95% CI for each outcome."
      }
    ]
  },
  "alone-af": {
    "detail": {
      "baseline": [
        {
          "label": "Age",
          "value": "Mean 63 vs 65 years (discontinue vs continue).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Women",
          "value": "23.0% vs 26.7% (24.9% overall).",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "AF type",
          "value": "Paroxysmal 66.2% vs 69.0%; persistent 33.8% vs 31.0%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Time since ablation",
          "value": "Median 2.5 vs 2.3 years; overall mean 3.6 years.",
          "src": [
            "A1",
            "A2"
          ]
        },
        {
          "label": "Stroke risk",
          "value": "Mean CHA2DS2-VASc 2.1 overall: below 2 in 29.4%, 2 in 40.1%, 3 in 19.8%, 4 or higher in 10.7%.",
          "src": [
            "A2"
          ]
        },
        {
          "label": "Bleeding risk",
          "value": "Mean HAS-BLED 1.8.",
          "src": [
            "A2"
          ]
        },
        {
          "label": "Comorbidities",
          "value": "Hypertension 70.3% vs 68.8%; diabetes 16.3% vs 21.3%; heart failure 15.8% vs 14.7%; prior stroke or TIA 5.5% vs 5.7%.",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Renal function",
          "value": "Mean CrCl 85.9 vs 85.4 mL/min (Cockcroft-Gault).",
          "src": [
            "A1"
          ]
        },
        {
          "label": "Ablation",
          "value": "Radiofrequency 87.4% vs 85.2% (otherwise cryoballoon); pulmonary vein isolation in all.",
          "src": [
            "A3"
          ]
        }
      ],
      "endpoints": [
        {
          "title": "Outcomes at 2 years (intention-to-treat)",
          "arms": [
            "Discontinue OAC (n=417)",
            "Continue DOAC (n=423)"
          ],
          "unit": "no. of patients (Kaplan-Meier %)",
          "comparisons": [
            "Absolute difference, percentage points (95% CI)"
          ],
          "rows": [
            {
              "label": "Stroke, systemic embolism or major bleeding (primary)",
              "values": [
                "1 (0.3)",
                "8 (2.2)"
              ],
              "effects": [
                "−1.9 (−3.5 to −0.3); log-rank P=.02"
              ],
              "src": [
                "E1",
                "E2"
              ]
            },
            {
              "label": "Stroke",
              "values": [
                "1 (0.3)",
                "5 (1.4)"
              ],
              "effects": [
                "−1.1 (−2.4 to 0.3)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Ischemic stroke",
              "values": [
                "1 (0.3)",
                "3 (0.8)"
              ],
              "effects": [
                "−0.5 (−1.6 to 0.6)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Hemorrhagic stroke",
              "values": [
                "0",
                "2 (0.6)"
              ],
              "effects": [
                "−0.6 (−1.3 to 0.2)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Systemic embolism",
              "values": [
                "0",
                "0"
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
                "0",
                "5 (1.4)"
              ],
              "effects": [
                "−1.4 (−2.6 to −0.2)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Intracranial bleeding",
              "values": [
                "0",
                "2 (0.6)"
              ],
              "effects": [
                "−0.6 (−1.3 to 0.2)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Transient ischemic attack",
              "values": [
                "2 (0.6)",
                "0"
              ],
              "effects": [
                "0.6 (−0.2 to 1.3)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Clinically relevant nonmajor bleeding",
              "values": [
                "5 (1.4)",
                "7 (1.9)"
              ],
              "effects": [
                "−0.5 (−2.4 to 1.4)"
              ],
              "src": [
                "E1"
              ]
            },
            {
              "label": "Hospitalization for any cause",
              "values": [
                "30 (8.3)",
                "38 (10.0)"
              ],
              "effects": [
                "−1.7 (−5.8 to 2.5)"
              ],
              "src": [
                "E1"
              ]
            }
          ],
          "note": "No deaths or myocardial infarctions occurred in either group. Percentages are Kaplan-Meier estimates, and secondary-outcome CIs were not adjusted for multiplicity. Per-protocol (790 patients): primary outcome 0.3% vs 2.3%, difference −2.0 (−3.7 to −0.3).",
          "noteSrc": [
            "E1",
            "E3",
            "S1"
          ]
        }
      ],
      "subgroups": [
        {
          "label": "Across prespecified subgroups",
          "value": "The paper reports a consistent effect across all subgroups; the forest plot is in eFigure 2 of Supplement 2, which was not available for this review.",
          "src": [
            "S1"
          ]
        },
        {
          "label": "Sensitivity analysis adjusted for age and sex",
          "value": "The paper prints a difference of −2.2 percentage points (95% CI −25.5 to 0) and calls it significant; an interval that reaches 0, with a lower limit of −25.5, does not fit that statement and cannot be checked here. The primary analysis is −1.9 (−3.5 to −0.3).",
          "src": [
            "S1",
            "E2"
          ]
        },
        {
          "label": "Higher stroke risk",
          "value": "The authors state that among patients with CHA2DS2-VASc 4 or higher (90 patients, 10.7%), stopping anticoagulation was not associated with more stroke or more primary events; no numbers are given in the main text, and their limitations say high-risk patients may have been too few to detect harm from stopping.",
          "src": [
            "S2",
            "A2",
            "LM1"
          ]
        }
      ],
      "nnt": [
        {
          "label": "Primary composite (paper-reported)",
          "value": "53 patients (95% CI 29 to 333) stopping rather than continuing OAC to prevent one primary event at 2 years, as reported by the authors.",
          "src": [
            "E2",
            "N1"
          ]
        },
        {
          "label": "From Table 2, major bleeding avoided (secondary outcome)",
          "value": "About 71 patients stopping OAC per major bleed avoided over 2 years, derived here from the Kaplan-Meier difference of 1.4 percentage points (95% CI 0.2 to 2.6, about 38 to 500); not reported by the paper. Based on 0 vs 5 events; secondary-outcome CIs were not adjusted for multiplicity.",
          "src": [
            "N2",
            "E1"
          ]
        }
      ],
      "dosing": [
        {
          "label": "In the trial (continue group)",
          "text": "Apixaban 5 mg twice daily (2.5 mg if at least 2 of: age 80 or older, weight 60 kg or less, creatinine 1.5 mg/dL or higher) or rivaroxaban 20 mg once daily (15 mg if CrCl 15 to 50 mL/min).",
          "src": [
            "D1"
          ]
        },
        {
          "label": "As prescribed",
          "text": "Apixaban 5 mg in 330 (78.0%); rivaroxaban 15 mg in 37 (8.7%) and 20 mg in 31 (7.3%). Reduced doses in 61 (14.4%), of whom only 14 (23.0%) met reduction criteria. 12 (2.9%) of the discontinue group stayed on OAC.",
          "src": [
            "D2"
          ]
        },
        {
          "label": "Current U.S. labels",
          "text": "ELIQUIS AF dosing is 5 mg twice daily, or 2.5 mg twice daily with at least two of age 80 or older, weight 60 kg or less, serum creatinine 1.5 mg/dL or higher (same as the trial). XARELTO AF dosing is 20 mg once daily with the evening meal for CrCl above 50 mL/min and 15 mg once daily for CrCl 50 or below.",
          "src": [
            "L1",
            "L2"
          ]
        },
        {
          "label": "Antiplatelets",
          "text": "Discouraged but allowed for indications such as PCI or ACS; used by 8.6% of the discontinue group vs 5.0% of the continue group.",
          "src": [
            "D1",
            "D2"
          ]
        }
      ],
      "conduct": [
        {
          "label": "Enrollment",
          "value": "840 randomized (417 discontinue, 423 continue) at 18 South Korean hospitals, July 28, 2020 to March 9, 2023; final follow-up June 4, 2025.",
          "src": [
            "A2",
            "E2"
          ]
        },
        {
          "label": "Eligibility",
          "value": "Ages 19 to 80, CHA2DS2-VASc at least 1 (men) or 2 (women), and no atrial arrhythmia recurrence for at least 1 year after ablation, checked with at least 2 Holter sessions of 24 to 72 hours.",
          "src": [
            "C1"
          ]
        },
        {
          "label": "Design",
          "value": "Investigator-initiated, open-label superiority trial; events adjudicated by a committee blinded to allocation.",
          "src": [
            "C2"
          ]
        },
        {
          "label": "Follow-up and recurrence",
          "value": "2-year follow-up completed in 86.8% vs 90.5%. Atrial arrhythmia recurred in 9.6% vs 8.7%, median 12 months after randomization.",
          "src": [
            "D2"
          ]
        },
        {
          "label": "Sample size",
          "value": "840 for 80% power (2-sided α .05), assuming 2-year primary rates of 9.2% with continuation and 4.2% with discontinuation.",
          "src": [
            "C3"
          ]
        }
      ],
      "funding": {
        "text": "Korean Health Technology R&D Project grants HC19C0130 and RS-2023-00265440 (Ministry of Health and Welfare) and Samjin Pharmaceutical; funders had no role in design, conduct, analysis or the manuscript.",
        "src": [
          "F1"
        ]
      },
      "limitations": [
        {
          "text": "Open-label design, with risk of reporting and ascertainment bias reduced by independent adjudication.",
          "src": [
            "LM1"
          ]
        },
        {
          "text": "Far fewer events than planned (2.2% vs 9.2% assumed with continued OAC), and few high-risk patients, which limits the ability to detect harm from stopping.",
          "src": [
            "LM1",
            "C3",
            "E1"
          ]
        },
        {
          "text": "The net composite is dominated by bleeding, which the authors say may favor stopping; the ischemic stroke difference was not significant (0.3% vs 0.8%; 95% CI −1.6 to 0.6), which does not show equivalence.",
          "src": [
            "LM1",
            "E1"
          ]
        },
        {
          "text": "Mostly East Asian patients and few women; Holter every 6 months may have missed some recurrences.",
          "src": [
            "LM1",
            "S2"
          ]
        }
      ]
    },
    "sourceNotes": [
      {
        "id": "A1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC12400166; JAMA 2025;334(14):1246-1254), Table 1",
        "quote": "Discontinued (n = 417) | Continued (n = 423) Age, mean (SD), y | 63 (8) | 65 (8) ... Female | 96 (23.0) | 113 (26.7) Type of atrial fibrillation, No. (%) a | | Paroxysmal | 276 (66.2) | 292 (69.0) Persistent | 141 (33.8) | 131 (31.0) Time from catheter ablation for atrial fibrillation to randomization, median (IQR), y | 2.5 (1.4-5.2) | 2.3 (1.2-4.5) Medical history, No. (%) a | | Hypertension | 293 (70.3) | 291 (68.8) Dyslipidemia | 102 (24.5) | 125 (29.6) Diabetes | 68 (16.3) | 90 (21.3) Heart failure | 66 (15.8) | 62 (14.7) Stroke or transient ischemic attack | 23 (5.5) | 24 (5.7) ... Creatinine clearance, mean (SD), mL/min e | 85.9 (13.1) | 85.4 (14.1) ... e Assessed using the Cockcroft-Gault formula."
      },
      {
        "id": "A2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC12400166; JAMA 2025;334(14):1246-1254), Results section",
        "quote": "Between July 28, 2020, and March 9, 2023, 840 patients were randomized at 18 hospitals in South Korea ( Figure 1 ); the mean age was 64 years (SD, 8 years), 209 (24.9%) were women, and 568 (67.6%) had paroxysmal AF. The date of final follow-up was June 4, 2025. ... The mean duration between catheter alation for AF and randomization was 3.6 years (SD, 3 years). The mean CHA 2 DS 2 -VASc score was 2.1 (SD, 1.0) and the mean HAS-BLED score was 1.8 (SD, 1.1). Among the 840 patients, 247 (29.4%) had a CHA 2 DS 2 -VASc score that was less than 2, 337 (40.1%) had a score of 2, 166 (19.8%) had a score of 3, and 90 (10.7%) had a score of 4 or greater"
      },
      {
        "id": "A3",
        "doc": "main",
        "locus": "Main (PMC full text, PMC12400166; JAMA 2025;334(14):1246-1254), Results section (after Table 1)",
        "quote": "Radiofrequency ablation was performed in 360 of 412 patients (87.4%) in the no oral anticoagulant group vs 352 of 413 patients (85.2%) in the oral anticoagulant group ... The remaining patients underwent cryoballoon ablation (eTable 3 in Supplement 2 ). Pulmonary vein isolation was performed in all cases."
      },
      {
        "id": "E1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC12400166; JAMA 2025;334(14):1246-1254), Table 2 and footnotes",
        "quote": "Discontinued (n = 417) | Continued (n = 423) Primary outcome Composite of stroke, systemic embolism, and major bleeding | 1 (0.3) | 8 (2.2) | −1.9 (−3.5 to −0.3) b Secondary outcomes: elements of the primary outcome c Stroke | 1 (0.3) | 5 (1.4) | −1.1 (−2.4 to 0.3) Ischemic | 1 (0.3) | 3 (0.8) | −0.5 (−1.6 to 0.6) Hemorrhagic | 0 | 2 (0.6) | −0.6 (−1.3 to 0.2) Systemic embolism | 0 | 0 | Major bleeding | 0 | 5 (1.4) | −1.4 (−2.6 to −0.2) Intracranial | 0 | 2 (0.6) | −0.6 (−1.3 to 0.2) ... Transient ischemic attack | 2 (0.6) | 0 | 0.6 (−0.2 to 1.3) Myocardial infarction | 0 | 0 | Clinically relevant nonmajor bleeding | 5 (1.4) | 7 (1.9) | −0.5 (−2.4 to 1.4) All-cause mortality | 0 | 0 | Hospitalization due to any causes | 30 (8.3) | 38 (10.0) | −1.7 (−5.8 to 2.5) a The percentages were calculated with the use of a Kaplan-Meier survival analysis ... c For all of the secondary outcomes, the 95% CIs were not adjusted for multiple comparisons"
      },
      {
        "id": "E2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC12400166; JAMA 2025;334(14):1246-1254), Results section (Primary Outcome and Secondary Outcomes)",
        "quote": "At 2 years, the primary outcome occurred in 1 of 417 patients (0.3%) in the no oral anticoagulant group vs 8 of 423 patients (2.2%) in the oral anticoagulant group (absolute difference, –1.9 percentage points [95% CI, –3.5 to –0.3]; log-rank P = .02; Table 2 and Figure 2 A). To prevent 1 primary outcome event at 2 years, the number needed to treat for discontinuing oral anticoagulant vs continuing anticoagulant therapy was 53 patients (95% CI, 29 to 333 patients)."
      },
      {
        "id": "E3",
        "doc": "main",
        "locus": "Main (PMC full text, PMC12400166; JAMA 2025;334(14):1246-1254), Results section (Primary Outcome and Secondary Outcomes)",
        "quote": "There were no reported cases of all-cause mortality or myocardial infarction in either group."
      },
      {
        "id": "S1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC12400166; JAMA 2025;334(14):1246-1254), Results section (Sensitivity and Subgroup Analyses; Treatments and Follow-Up)",
        "quote": "The per-protocol population analysis included 790 patients ... For the primary outcome, the estimates at 2 years were 0.3% in the no oral anticoagulant group vs 2.3% in the oral anticoagulant group (absolute difference, −2.0 percentage points [95% CI, −3.7 to −0.3]; Figure 3 ). The treatment effect of oral anticoagulant discontinuation on the primary outcome appeared consistent across all subgroups (eFigure 2 in Supplement 2 ). After adjustment for age and sex, the difference in the cumulative incidence of the primary outcome remained significant (absolute difference, –2.2 percentage points [95% CI, –25.5 to 0])."
      },
      {
        "id": "S2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC12400166; JAMA 2025;334(14):1246-1254), Discussion section",
        "quote": "Notably, even among high-risk patients (CHA 2 DS 2 -VASc score ≥4) in the current study, discontinuing anticoagulation was not associated with an increased stroke risk or an increased risk for the primary composite outcome. ... In this study, 1- to 3-day Holter monitoring every 6 months, which was supplemented by symptom-driven assessments, identified AF recurrence in approximately 10% of participants ... Although the monitoring strategy used in this trial may have underestimated AF recurrence rates relative to continuous monitoring or longer-term ambulatory ECG monitoring"
      },
      {
        "id": "N1",
        "doc": "arithmetic",
        "locus": "Derived from Table 2 (Main, PMC12400166)",
        "quote": "Composite of stroke, systemic embolism, and major bleeding | 1 (0.3) | 8 (2.2) | −1.9 (−3.5 to −0.3) b",
        "arithmetic": "100/1.9 = 52.6 (reported as 53). Kaplan-Meier 2-year difference; a crude count-based calculation (8/423 = 1.89%, 1/417 = 0.24%, difference 1.65 points) would give 100/1.65 = 60.6."
      },
      {
        "id": "N2",
        "doc": "arithmetic",
        "locus": "Derived from Table 2 (Main, PMC12400166)",
        "quote": "Major bleeding | 0 | 5 (1.4) | −1.4 (−2.6 to −0.2)",
        "arithmetic": "100/1.4 = 71.4 (about 71). Kaplan-Meier 2-year difference from Table 2; not reported by the paper. From the 95% CI −2.6 to −0.2: 100/2.6 = 38.5 and 100/0.2 = 500. A crude count-based figure (5/423 = 1.18%, 0/417 = 0%) would give 100/1.18 = 84.6."
      },
      {
        "id": "D1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC12400166; JAMA 2025;334(14):1246-1254), Methods section (Randomization and Study Procedures)",
        "quote": "they received either 5 mg of apixaban twice daily or 20 mg of rivaroxaban once daily. The dose of apixaban was reduced to 2.5 mg twice daily in patients meeting at least 2 of the following criteria: (1) age of 80 years or older, (2) body weight of 60 kg or less, and (3) serum creatinine level of 1.5 mg/dL or greater ... The dose of rivaroxaban was reduced to 15 mg once daily in patients with a creatinine clearance of 15 to 50 mL/min. ... Antiplatelet therapy was generally discouraged but allowed in both groups when clinically indicated (such as in patients with percutaneous coronary intervention or acute coronary syndrome)."
      },
      {
        "id": "D2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC12400166; JAMA 2025;334(14):1246-1254), Results section (Treatments and Follow-Up)",
        "quote": "Of the 417 patients in the no oral anticoagulant group, 12 (2.9%) continued to receive oral anticoagulant therapy vs all 423 patients (100%) in the oral anticoagulant group. Of the 423 patients in the oral anticoagulant therapy group, 330 (78.0%) were prescribed 5 mg of apixaban (most common dose), 37 (8.7%) were prescribed 15 mg of rivaroxaban, and 31 (7.3%) were prescribed 20 mg of rivaroxaban. Of the 423 patients in the oral anticoagulant group, regular doses were prescribed for 362 (85.6%) and reduced doses were prescribed for 61 (14.4%). Of these 61 patients who received reduced doses of oral anticoagulant therapy, 14 (23.0%) met the criteria for dose reduction. Antiplatelet therapy was used in 36 of 417 patients (8.6%) in the no oral anticoagulant group vs 21 of 423 patients (5.0%) in the oral anticoagulant group. At 2 years, follow-up was completed in 362 of 417 patients (86.8%) in the no oral anticoagulant group vs 383 of 423 patients (90.5%) in the oral anticoagulant group. Atrial arrhythmia recurred in 40 patients (9.6%) in the no oral anticoagulant group vs 37 patients (8.7%) in the oral anticoagulant group; the median time to recurrence after randomization was 12 months"
      },
      {
        "id": "C1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC12400166; JAMA 2025;334(14):1246-1254), Methods section (Study Population)",
        "quote": "Patients aged 19 to 80 years with a history of AF who had undergone AF catheter ablation were eligible for inclusion. Enrollment was limited to individuals at intermediate or high risk of thromboembolism (defined as a CHA 2 DS 2 -VASc score of ≥1 for men or ≥2 for women) who remained free from atrial arrhythmia recurrence for at least 1 year after ablation. ... which was assessed after the ablation using at least 2 sessions of 24- to 72-hour Holter monitoring"
      },
      {
        "id": "C2",
        "doc": "main",
        "locus": "Main (PMC full text, PMC12400166; JAMA 2025;334(14):1246-1254), Methods section (Study Design; Outcomes)",
        "quote": "This investigator-initiated, open-label, multicenter, superiority randomized clinical trial was conducted across 18 centers in South Korea. ... Adjudication of the outcomes was performed by an independent clinical event adjudication committee that remained blinded to treatment allocation"
      },
      {
        "id": "C3",
        "doc": "main",
        "locus": "Main (PMC full text, PMC12400166; JAMA 2025;334(14):1246-1254), Methods section (Sample Size Calculation)",
        "quote": "Assuming a dropout rate of 7%, and targeting 80% power with a 2-sided α level of .05, the total sample size required was calculated to be 840 patients with 420 patients allocated to each group. The expected 2-year incidence rate for the primary outcome in the discontinue oral anticoagulant group was projected at 4.2% ... The expected 2-year incidence rate for the primary outcome in the continue oral anticoagulant therapy group was estimated at 9.2%"
      },
      {
        "id": "F1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC12400166; JAMA 2025;334(14):1246-1254), Article Information section (Funding/Support; Role of the Funder/Sponsor)",
        "quote": "Funding/Support: This research was supported by grants HC19C0130 and RS-2023-00265440 from the Korean Health Technology Research and Development Project through the Korean Health Industry Development Institute funded by the South Korean Ministry of Health and Welfare and with funding from Samjin Pharmaceutical Co Ltd. Role of the Funder/Sponsor: The funders/sponsors had no role in the design and conduct of the study"
      },
      {
        "id": "LM1",
        "doc": "main",
        "locus": "Main (PMC full text, PMC12400166; JAMA 2025;334(14):1246-1254), Discussion section (Limitations)",
        "quote": "First, the open-label design carries an inherent risk of reporting and ascertainment bias; however, we minimized this bias by having an independent adjudication committee evaluate all events. Second, although the associations between discontinuation of anticoagulant therapy and improved net clinical outcomes were consistently observed in the subgroup analyses, the overall number of events was lower than anticipated, and the proportion of patients at high stroke risk may have been relatively small to detect a potential disadvantage of stopping anticoagulation. Third, the primary outcome was a composite of stroke, systemic embolism, and major bleeding. Given the higher frequency of bleeding compared with ischemic events, the use of a net clinical outcome may have biased the results in favor of discontinuing oral anticoagulant therapy. Fourth, because the study population consisted predominantly of East Asian patients, who have been considered at higher bleeding risk, 30 and included relatively few women"
      },
      {
        "id": "L1",
        "doc": "label",
        "locus": "ELIQUIS label (DailyMed setid e9481622-7cc6-418a-acb6-c5450daae9b0, v39, effective 2026-08-17), Section 2.1 (Recommended Dose in Adult Patients)",
        "quote": "The recommended dose of ELIQUIS for most patients is 5 mg taken orally twice daily. The recommended dose of ELIQUIS is 2.5 mg twice daily in patients with at least two of the following characteristics: • age greater than or equal to 80 years • body weight less than or equal to 60 kg • serum creatinine greater than or equal to 1.5 mg/dL"
      },
      {
        "id": "L2",
        "doc": "label",
        "locus": "XARELTO label (DailyMed setid 10db92f9-2300-4a80-836b-673e1ae91610, v65, effective 2026-09-10), Section 2.1 (Table 1, Recommended Dosage in Adults)",
        "quote": "Reduction in Risk of Stroke in Nonvalvular Atrial Fibrillation CrCl >50 mL/min 20 mg once daily Take with evening meal CrCl ≤50 mL/min ... 15 mg once daily Take with evening meal"
      }
    ]
  }
};

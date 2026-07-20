// ═══════════════════════════════════════
// COMPLETE US SIZING DATA — INFANT THROUGH ADULT
// Body measurements + pattern cut measurements with SA
// ═══════════════════════════════════════

const MEASUREMENTS = {

  // ─── GIRLS / WOMEN ───────────────────

  girls_infant: {
    label: "Infant (Preemie–24M)",
    gender: "female",
    ageGroup: "infant",
    sizes: {
      "Preemie":  { age:"0–1 mo", weight:"Up to 5 lbs", height:"Up to 17\"", chest:14.5, waist:14, hip:15, backWaistLength:5.5, shoulder:6.5, neck:8, armholeDepth:3, sleeveLength:6, upperArm:5, wrist:4, inseam:5, outseam:9, frontRise:4.5, backRise:5, thigh:8.5 },
      "Newborn":  { age:"0–1 mo", weight:"5–8 lbs", height:"17–21\"", chest:15, waist:15, hip:15.5, backWaistLength:6, shoulder:7, neck:8.5, armholeDepth:3.25, sleeveLength:7, upperArm:5.5, wrist:4.25, inseam:6, outseam:10.5, frontRise:5, backRise:5.5, thigh:9 },
      "0–3M":    { age:"0–3 mo", weight:"8–12 lbs", height:"21–24\"", chest:16, waist:16.5, hip:17, backWaistLength:6.75, shoulder:7.5, neck:9, armholeDepth:3.5, sleeveLength:8, upperArm:6, wrist:4.5, inseam:7, outseam:12.5, frontRise:5.75, backRise:6.5, thigh:10 },
      "3–6M":    { age:"3–6 mo", weight:"12–16 lbs", height:"24–26.5\"", chest:17, waist:17, hip:17.5, backWaistLength:7.25, shoulder:8, neck:9.5, armholeDepth:3.75, sleeveLength:9, upperArm:6.5, wrist:5, inseam:8, outseam:14, frontRise:6.25, backRise:7, thigh:10.5 },
      "6–9M":    { age:"6–9 mo", weight:"16–19 lbs", height:"26.5–28.5\"", chest:17.5, waist:17.5, hip:18, backWaistLength:7.75, shoulder:8.25, neck:9.75, armholeDepth:4, sleeveLength:9.5, upperArm:7, wrist:5.25, inseam:9, outseam:15, frontRise:6.5, backRise:7.25, thigh:11 },
      "9–12M":   { age:"9–12 mo", weight:"19–22 lbs", height:"28.5–30\"", chest:18, waist:18, hip:18.5, backWaistLength:8.25, shoulder:8.5, neck:10, armholeDepth:4.25, sleeveLength:10, upperArm:7.25, wrist:5.5, inseam:10, outseam:16, frontRise:7, backRise:7.75, thigh:11.5 },
      "12–18M":  { age:"12–18 mo", weight:"22–26 lbs", height:"30–32\"", chest:19, waist:19, hip:20, backWaistLength:9, shoulder:9, neck:10.5, armholeDepth:4.5, sleeveLength:11, upperArm:7.5, wrist:5.75, inseam:11.5, outseam:18, frontRise:7.5, backRise:8.25, thigh:12 },
      "18–24M":  { age:"18–24 mo", weight:"26–29 lbs", height:"32–33.5\"", chest:20, waist:19.5, hip:20.5, backWaistLength:9.5, shoulder:9.5, neck:10.75, armholeDepth:4.75, sleeveLength:12, upperArm:8, wrist:6, inseam:13, outseam:20, frontRise:8, backRise:8.75, thigh:12.5 }
    }
  },

  girls_toddler: {
    label: "Toddler (2T–5T)",
    gender: "female",
    ageGroup: "toddler",
    sizes: {
      "2T": { age:"2 yrs", weight:"29–32 lbs", height:"33.5–35\"", chest:21, waist:20, hip:21, backWaistLength:9.75, shoulder:9.75, neck:11, armholeDepth:5, sleeveLength:12.5, upperArm:8.25, wrist:6, inseam:14, outseam:21, frontRise:8, backRise:8.75, thigh:13, knee:10 },
      "3T": { age:"3 yrs", weight:"32–35 lbs", height:"35–38\"", chest:22, waist:20.5, hip:22, backWaistLength:10.25, shoulder:10, neck:11.25, armholeDepth:5.25, sleeveLength:13.5, upperArm:8.5, wrist:6.25, inseam:15.5, outseam:23, frontRise:8.25, backRise:9, thigh:13.5, knee:10.5 },
      "4T": { age:"4 yrs", weight:"35–39 lbs", height:"38–41\"", chest:23, waist:21, hip:23, backWaistLength:10.75, shoulder:10.5, neck:11.5, armholeDepth:5.5, sleeveLength:14.5, upperArm:8.75, wrist:6.5, inseam:17, outseam:25, frontRise:8.5, backRise:9.5, thigh:14, knee:11 },
      "5T": { age:"5 yrs", weight:"39–45 lbs", height:"41–44\"", chest:24, waist:21.5, hip:24, backWaistLength:11.25, shoulder:11, neck:11.75, armholeDepth:5.75, sleeveLength:15.5, upperArm:9, wrist:6.75, inseam:18.5, outseam:27, frontRise:9, backRise:10, thigh:14.5, knee:11.5 }
    }
  },

  girls_little: {
    label: "Little Girls (4–6X)",
    gender: "female",
    ageGroup: "child",
    sizes: {
      "4":  { age:"4–5 yrs", height:"38–41\"", chest:23, waist:21, hip:23, backWaistLength:10.75, shoulder:10.5, neck:11.5, armholeDepth:5.5, sleeveLength:14.5, upperArm:8.75, wrist:6.5, inseam:17, outseam:25, frontRise:8.5, backRise:9.5, thigh:14, knee:11 },
      "5":  { age:"5–6 yrs", height:"41–44\"", chest:24, waist:21.5, hip:24, backWaistLength:11.25, shoulder:11, neck:11.75, armholeDepth:5.75, sleeveLength:15.5, upperArm:9, wrist:6.75, inseam:18.5, outseam:27, frontRise:9, backRise:10, thigh:14.5, knee:11.5 },
      "6":  { age:"6–7 yrs", height:"44–46.5\"", chest:25, waist:22, hip:25.5, backWaistLength:11.75, shoulder:11.5, neck:12, armholeDepth:6, sleeveLength:16.5, upperArm:9.5, wrist:7, inseam:20, outseam:29, frontRise:9.5, backRise:10.5, thigh:15, knee:12 },
      "6X": { age:"7 yrs", height:"46.5–48.5\"", chest:25.5, waist:22.5, hip:26.5, backWaistLength:12, shoulder:11.75, neck:12.25, armholeDepth:6.25, sleeveLength:17, upperArm:9.75, wrist:7.25, inseam:21, outseam:30, frontRise:9.75, backRise:10.75, thigh:15.5, knee:12.25 }
    }
  },

  girls_big: {
    label: "Big Girls / Youth (7–16)",
    gender: "female",
    ageGroup: "youth",
    sizes: {
      "7":  { age:"7–8 yrs", height:"48.5–50.5\"", chest:26.5, waist:23, hip:27.5, backWaistLength:12.5, frontWaistLength:10.5, shoulder:12, neck:12.5, armholeDepth:6.25, sleeveLength:17.5, upperArm:9.75, wrist:7.25, acrossBack:11, acrossFront:10.5, inseam:22, outseam:31, frontRise:9.5, backRise:10.5, thigh:16, knee:12.5 },
      "8":  { age:"8–9 yrs", height:"50.5–52.5\"", chest:27.5, waist:23.5, hip:28.5, backWaistLength:13, frontWaistLength:11, shoulder:12.5, neck:12.75, armholeDepth:6.5, sleeveLength:18.5, upperArm:10, wrist:7.5, acrossBack:11.5, acrossFront:11, inseam:23.5, outseam:33, frontRise:10, backRise:11, thigh:16.5, knee:13 },
      "10": { age:"9–10 yrs", height:"52.5–55\"", chest:29, waist:24.5, hip:30, backWaistLength:13.75, frontWaistLength:11.75, shoulder:13, neck:13, armholeDepth:7, sleeveLength:20, upperArm:10.5, wrist:7.75, acrossBack:12, acrossFront:11.5, inseam:25.5, outseam:35.5, frontRise:10.5, backRise:11.5, thigh:17.5, knee:13.5 },
      "12": { age:"10–12 yrs", height:"55–58\"", chest:30.5, waist:25.5, hip:32, backWaistLength:14.5, frontWaistLength:12.5, shoulder:13.5, neck:13.5, armholeDepth:7.5, sleeveLength:21.5, upperArm:11, wrist:8, acrossBack:12.5, acrossFront:12, inseam:27.5, outseam:38, frontRise:11, backRise:12.25, thigh:18.5, knee:14 },
      "14": { age:"12–14 yrs", height:"58–61\"", chest:32, waist:26.5, hip:34, backWaistLength:15.25, frontWaistLength:13.5, shoulder:14, neck:13.75, armholeDepth:7.75, sleeveLength:23, upperArm:11.5, wrist:8.25, acrossBack:13, acrossFront:12.5, inseam:29, outseam:40, frontRise:11.5, backRise:13, thigh:19.5, knee:14.5 },
      "16": { age:"14+ yrs", height:"61–63\"", chest:33.5, waist:27.5, hip:36, backWaistLength:15.75, frontWaistLength:14.25, shoulder:14.5, neck:14, armholeDepth:8, sleeveLength:24, upperArm:12, wrist:8.5, acrossBack:13.5, acrossFront:13, inseam:30.5, outseam:42, frontRise:12, backRise:13.5, thigh:20.5, knee:15 }
    }
  },

  women: {
    label: "Women (XS–3XL)",
    gender: "female",
    ageGroup: "adult",
    sizes: {
      "XS (0–2)":  { age:"Adult", bust:31.5, waist:24, hip:34, backWaistLength:15.75, frontWaistLength:14.5, shoulder:14.5, neck:13.5, armholeDepth:7.5, sleeveLength:23, upperArm:10, wrist:6, acrossBack:13.5, acrossFront:12.75, inseam:31, outseam:42, frontRise:10, backRise:13.5, thigh:20, knee:14 },
      "S (4–6)":   { age:"Adult", bust:33.5, waist:26, hip:36, backWaistLength:16, frontWaistLength:15, shoulder:15, neck:14, armholeDepth:7.75, sleeveLength:23.5, upperArm:10.75, wrist:6.25, acrossBack:14, acrossFront:13.25, inseam:31, outseam:42.5, frontRise:10.5, backRise:14, thigh:21.5, knee:14.5 },
      "M (8–10)":  { age:"Adult", bust:36, waist:28.5, hip:38.5, backWaistLength:16.25, frontWaistLength:15.5, shoulder:15.5, neck:14.5, armholeDepth:8, sleeveLength:24, upperArm:11.5, wrist:6.5, acrossBack:14.75, acrossFront:14, inseam:31.5, outseam:43, frontRise:11, backRise:14.5, thigh:23, knee:15.25 },
      "L (12–14)": { age:"Adult", bust:39, waist:31.5, hip:41.5, backWaistLength:16.5, frontWaistLength:16, shoulder:16, neck:15, armholeDepth:8.5, sleeveLength:24.25, upperArm:12.5, wrist:6.75, acrossBack:15.5, acrossFront:15, inseam:31.5, outseam:43.5, frontRise:11.5, backRise:15.5, thigh:24.5, knee:16 },
      "XL (16–18)":{ age:"Adult", bust:42.5, waist:35, hip:44.5, backWaistLength:17, frontWaistLength:16.75, shoulder:16.5, neck:15.75, armholeDepth:9, sleeveLength:24.5, upperArm:14, wrist:7, acrossBack:16.25, acrossFront:15.75, inseam:31.5, outseam:44, frontRise:12.5, backRise:16.5, thigh:26.5, knee:17 },
      "2XL (20–22)":{ age:"Adult", bust:46, waist:38.5, hip:48, backWaistLength:17.25, frontWaistLength:17.25, shoulder:17, neck:16.5, armholeDepth:9.5, sleeveLength:24.75, upperArm:15.5, wrist:7.25, acrossBack:17, acrossFront:16.5, inseam:31.5, outseam:44.5, frontRise:13.5, backRise:17.5, thigh:28.5, knee:18 },
      "3XL (24–26)":{ age:"Adult", bust:50, waist:42.5, hip:52, backWaistLength:17.5, frontWaistLength:17.75, shoulder:17.5, neck:17.25, armholeDepth:10, sleeveLength:25, upperArm:17, wrist:7.5, acrossBack:17.75, acrossFront:17.25, inseam:31.5, outseam:45, frontRise:14.5, backRise:18.5, thigh:30.5, knee:19 }
    }
  },

  // ─── BOYS / MEN ──────────────────────

  boys_infant: {
    label: "Infant (Preemie–24M)",
    gender: "male",
    ageGroup: "infant",
    sizes: {
      "Preemie":  { age:"0–1 mo", weight:"Up to 5 lbs", height:"Up to 17\"", chest:14.5, waist:14, hip:15, backWaistLength:5.5, shoulder:6.75, neck:8, armholeDepth:3, sleeveLength:6, upperArm:5, wrist:4, inseam:5, outseam:9, frontRise:4.5, backRise:5, thigh:8.5 },
      "Newborn":  { age:"0–1 mo", weight:"5–8 lbs", height:"17–21\"", chest:15, waist:15, hip:15.5, backWaistLength:6, shoulder:7.25, neck:8.5, armholeDepth:3.25, sleeveLength:7, upperArm:5.5, wrist:4.25, inseam:6, outseam:10.5, frontRise:5, backRise:5.5, thigh:9 },
      "0–3M":    { age:"0–3 mo", weight:"8–12.5 lbs", height:"21–24\"", chest:16, waist:16.5, hip:17, backWaistLength:6.75, shoulder:7.75, neck:9, armholeDepth:3.5, sleeveLength:8, upperArm:6, wrist:4.5, inseam:7.25, outseam:12.75, frontRise:5.75, backRise:6.5, thigh:10 },
      "3–6M":    { age:"3–6 mo", weight:"12.5–17 lbs", height:"24–27\"", chest:17, waist:17, hip:17.5, backWaistLength:7.5, shoulder:8.25, neck:9.5, armholeDepth:3.75, sleeveLength:9.25, upperArm:6.5, wrist:5, inseam:8.25, outseam:14.5, frontRise:6.5, backRise:7.25, thigh:10.75 },
      "6–9M":    { age:"6–9 mo", weight:"17–20 lbs", height:"27–28.5\"", chest:17.5, waist:17.5, hip:18, backWaistLength:8, shoulder:8.5, neck:10, armholeDepth:4, sleeveLength:9.75, upperArm:7, wrist:5.25, inseam:9.25, outseam:15.5, frontRise:6.75, backRise:7.5, thigh:11.25 },
      "9–12M":   { age:"9–12 mo", weight:"20–23 lbs", height:"28.5–30\"", chest:18, waist:18, hip:18.5, backWaistLength:8.5, shoulder:8.75, neck:10.25, armholeDepth:4.25, sleeveLength:10.5, upperArm:7.5, wrist:5.5, inseam:10.25, outseam:16.5, frontRise:7, backRise:7.75, thigh:11.75 },
      "12–18M":  { age:"12–18 mo", weight:"23–27 lbs", height:"30–32\"", chest:19, waist:19, hip:20, backWaistLength:9.25, shoulder:9.25, neck:10.75, armholeDepth:4.5, sleeveLength:11.5, upperArm:7.75, wrist:5.75, inseam:12, outseam:18.5, frontRise:7.5, backRise:8.25, thigh:12.25 },
      "18–24M":  { age:"18–24 mo", weight:"27–30 lbs", height:"32–33.5\"", chest:20, waist:19.5, hip:20.5, backWaistLength:9.75, shoulder:9.75, neck:11, armholeDepth:5, sleeveLength:12.5, upperArm:8.25, wrist:6, inseam:13.5, outseam:20.5, frontRise:8, backRise:8.75, thigh:12.75 }
    }
  },

  boys_toddler: {
    label: "Toddler (2T–5T)",
    gender: "male",
    ageGroup: "toddler",
    sizes: {
      "2T": { age:"2 yrs", weight:"30–33 lbs", height:"33.5–35\"", chest:21, waist:20, hip:21, backWaistLength:10, shoulder:10, neck:11, armholeDepth:5, sleeveLength:13, upperArm:8.25, wrist:6, inseam:14.5, outseam:21.5, frontRise:8, backRise:9, thigh:13.25, knee:10.25 },
      "3T": { age:"3 yrs", weight:"33–36 lbs", height:"35–38\"", chest:22, waist:20.5, hip:22, backWaistLength:10.5, shoulder:10.5, neck:11.25, armholeDepth:5.25, sleeveLength:14, upperArm:8.5, wrist:6.25, inseam:16, outseam:23.5, frontRise:8.25, backRise:9.25, thigh:13.75, knee:10.75 },
      "4T": { age:"4 yrs", weight:"36–40 lbs", height:"38–41\"", chest:23, waist:21, hip:23, backWaistLength:11, shoulder:10.75, neck:11.75, armholeDepth:5.5, sleeveLength:15, upperArm:8.75, wrist:6.5, inseam:17.5, outseam:25.5, frontRise:8.5, backRise:9.5, thigh:14.25, knee:11 },
      "5T": { age:"5 yrs", weight:"40–46 lbs", height:"41–44\"", chest:24, waist:21.5, hip:24, backWaistLength:11.5, shoulder:11.25, neck:12, armholeDepth:5.75, sleeveLength:16, upperArm:9.25, wrist:6.75, inseam:19, outseam:27.5, frontRise:9, backRise:10, thigh:14.75, knee:11.5 }
    }
  },

  boys_little: {
    label: "Little Boys (4–7)",
    gender: "male",
    ageGroup: "child",
    sizes: {
      "4": { age:"4–5 yrs", height:"38–41\"", chest:23, waist:21, hip:23, backWaistLength:11, shoulder:10.75, neck:11.75, armholeDepth:5.5, sleeveLength:15, upperArm:8.75, wrist:6.5, acrossBack:10.75, acrossFront:10.25, inseam:17.5, outseam:25.5, frontRise:8.5, backRise:9.5, thigh:14.25, knee:11 },
      "5": { age:"5–6 yrs", height:"41–44\"", chest:24, waist:21.5, hip:24, backWaistLength:11.5, shoulder:11.25, neck:12, armholeDepth:5.75, sleeveLength:16, upperArm:9.25, wrist:6.75, acrossBack:11.25, acrossFront:10.75, inseam:19, outseam:27.5, frontRise:9, backRise:10, thigh:14.75, knee:11.5 },
      "6": { age:"6–7 yrs", height:"44–46.5\"", chest:25, waist:22, hip:25, backWaistLength:12, shoulder:11.75, neck:12.25, armholeDepth:6, sleeveLength:17, upperArm:9.5, wrist:7, acrossBack:11.5, acrossFront:11, inseam:20.5, outseam:29.5, frontRise:9.5, backRise:10.5, thigh:15.25, knee:12 },
      "7": { age:"7–8 yrs", height:"46.5–49\"", chest:26, waist:22.5, hip:26, backWaistLength:12.5, shoulder:12, neck:12.5, armholeDepth:6.25, sleeveLength:18, upperArm:10, wrist:7.25, acrossBack:12, acrossFront:11.5, inseam:22, outseam:31, frontRise:9.5, backRise:10.5, thigh:16, knee:12.5 }
    }
  },

  boys_big: {
    label: "Big Boys / Youth (8–20)",
    gender: "male",
    ageGroup: "youth",
    sizes: {
      "8":  { age:"8–9 yrs", height:"49–51.5\"", chest:27, waist:23, hip:27, backWaistLength:13, frontWaistLength:11, shoulder:12.5, neck:12.75, armholeDepth:6.5, sleeveLength:19, upperArm:10, wrist:7.5, acrossBack:12, acrossFront:11.5, inseam:23.5, outseam:33, frontRise:10, backRise:11, thigh:16.5, knee:13 },
      "10": { age:"9–10 yrs", height:"51.5–53.5\"", chest:28.5, waist:24, hip:28.5, backWaistLength:13.75, frontWaistLength:11.75, shoulder:13, neck:13, armholeDepth:7, sleeveLength:20.5, upperArm:10.5, wrist:7.75, acrossBack:12.5, acrossFront:12, inseam:25.5, outseam:36, frontRise:10.5, backRise:11.5, thigh:17.5, knee:13.5 },
      "12": { age:"10–12 yrs", height:"53.5–56\"", chest:30, waist:25, hip:30, backWaistLength:14.5, frontWaistLength:12.5, shoulder:13.5, neck:13.5, armholeDepth:7.5, sleeveLength:22, upperArm:11, wrist:8, acrossBack:13, acrossFront:12.5, inseam:27.5, outseam:38.5, frontRise:11, backRise:12.25, thigh:18.5, knee:14 },
      "14": { age:"12–13 yrs", height:"56–59\"", chest:32, waist:26.5, hip:32, backWaistLength:15.5, frontWaistLength:13.5, shoulder:14.5, neck:14, armholeDepth:8, sleeveLength:24, upperArm:11.75, wrist:8.5, acrossBack:14, acrossFront:13.5, inseam:29.5, outseam:41, frontRise:11.75, backRise:13, thigh:19.75, knee:15 },
      "16": { age:"13–14 yrs", height:"59–62\"", chest:33.5, waist:27.5, hip:33.5, backWaistLength:16.25, frontWaistLength:14.25, shoulder:15, neck:14.5, armholeDepth:8.5, sleeveLength:25, upperArm:12.25, wrist:8.75, acrossBack:14.5, acrossFront:14, inseam:31, outseam:43, frontRise:12.5, backRise:13.75, thigh:20.75, knee:15.5 },
      "18": { age:"14–15 yrs", height:"62–64\"", chest:35, waist:28.5, hip:35, backWaistLength:17, frontWaistLength:15, shoulder:15.5, neck:15, armholeDepth:9, sleeveLength:26, upperArm:12.75, wrist:9, acrossBack:15, acrossFront:14.5, inseam:32, outseam:44.5, frontRise:13, backRise:14.25, thigh:21.75, knee:16 },
      "20": { age:"15+ yrs", height:"64–66\"", chest:36.5, waist:29.5, hip:36.5, backWaistLength:17.5, frontWaistLength:15.5, shoulder:16, neck:15.5, armholeDepth:9.25, sleeveLength:27, upperArm:13.25, wrist:9.25, acrossBack:15.5, acrossFront:15, inseam:33, outseam:46, frontRise:13.5, backRise:14.75, thigh:22.75, knee:16.5 }
    }
  },

  men: {
    label: "Men (XS–3XL)",
    gender: "male",
    ageGroup: "adult",
    sizes: {
      "XS (34)":  { age:"Adult", chest:34, waist:28, hip:35, backWaistLength:17, frontWaistLength:15.5, shoulder:17, neck:14.5, armholeDepth:8.5, sleeveLength:32, upperArm:11.5, wrist:6.75, acrossBack:15.5, acrossFront:14.5, inseam:32, outseam:43.5, frontRise:10.5, backRise:14, thigh:21.5, knee:14.5 },
      "S (36)":   { age:"Adult", chest:36, waist:30, hip:37, backWaistLength:17.25, frontWaistLength:16, shoulder:17.5, neck:15, armholeDepth:9, sleeveLength:32.5, upperArm:12.25, wrist:7, acrossBack:16, acrossFront:15, inseam:32, outseam:44, frontRise:11, backRise:14.5, thigh:22.5, knee:15 },
      "M (38–40)":{ age:"Adult", chest:39, waist:33, hip:40, backWaistLength:17.75, frontWaistLength:16.75, shoulder:18.5, neck:15.75, armholeDepth:9.5, sleeveLength:33, upperArm:13.25, wrist:7.25, acrossBack:17, acrossFront:16, inseam:32, outseam:44.5, frontRise:11.5, backRise:15, thigh:24, knee:15.75 },
      "L (42–44)":{ age:"Adult", chest:43, waist:37, hip:44, backWaistLength:18.25, frontWaistLength:17.5, shoulder:19.5, neck:16.5, armholeDepth:10, sleeveLength:33.5, upperArm:14.5, wrist:7.5, acrossBack:18, acrossFront:17.25, inseam:32, outseam:45, frontRise:12, backRise:15.75, thigh:25.5, knee:16.5 },
      "XL (46–48)":{ age:"Adult", chest:47, waist:41, hip:48, backWaistLength:18.5, frontWaistLength:18, shoulder:20.25, neck:17.25, armholeDepth:10.5, sleeveLength:34, upperArm:16, wrist:7.75, acrossBack:19, acrossFront:18.25, inseam:32, outseam:45.5, frontRise:12.75, backRise:16.5, thigh:27, knee:17.25 },
      "2XL (50–52)":{ age:"Adult", chest:51, waist:45, hip:52, backWaistLength:18.75, frontWaistLength:18.5, shoulder:21, neck:18, armholeDepth:11, sleeveLength:34.25, upperArm:17.5, wrist:8, acrossBack:20, acrossFront:19.25, inseam:32, outseam:46, frontRise:13.5, backRise:17.25, thigh:29, knee:18 },
      "3XL (54–56)":{ age:"Adult", chest:55, waist:49, hip:56, backWaistLength:19, frontWaistLength:19, shoulder:21.75, neck:18.75, armholeDepth:11.5, sleeveLength:34.5, upperArm:19, wrist:8.25, acrossBack:21, acrossFront:20.25, inseam:32, outseam:46.5, frontRise:14.25, backRise:18, thigh:31, knee:19 }
    }
  }
};

// ─── FABRIC TYPE ADJUSTMENTS ───────────
// Applied on top of base measurements

const FABRIC_ADJUSTMENTS = {
  "cotton_woven": {
    label: "Cotton Woven (Quilting Cotton, Poplin, Broadcloth)",
    description: "Baseline fabric — no adjustments needed",
    easeAdjust: { chest:0, waist:0, hip:0, upperArm:0, thigh:0 },
    saAdjust: { seam:0, neckline:0, hemTop:0, hemBottom:0 },
    notes: "Standard seam allowance. Press seams open or to one side."
  },
  "jersey_knit": {
    label: "Jersey Knit / Cotton Knit / Interlock",
    description: "Moderate stretch — reduce ease significantly",
    easeAdjust: { chest:-1.5, waist:-0.75, hip:-1.5, upperArm:-1, thigh:-1.5 },
    saAdjust: { seam:-0.25, neckline:0, hemTop:0, hemBottom:0 },
    notes: "Use ballpoint/stretch needle. Use 3/8\" SA with serger or stretch stitch. Stabilize shoulders with clear elastic or stay tape."
  },
  "stretch_knit": {
    label: "Stretch Knit (Spandex Blends, Performance, Lycra)",
    description: "High stretch — use negative ease for fitted garments",
    easeAdjust: { chest:-2.5, waist:-1.5, hip:-2.5, upperArm:-1.5, thigh:-2 },
    saAdjust: { seam:-0.25, neckline:0, hemTop:0, hemBottom:-0.5 },
    notes: "Negative ease creates a snug fit. Use stretch needle and serger. Hem with coverstitch or twin needle. Test stretch recovery before cutting."
  },
  "rib_knit": {
    label: "Rib Knit (1x1, 2x2 Rib)",
    description: "High stretch with strong recovery — significant negative ease",
    easeAdjust: { chest:-3, waist:-2, hip:-3, upperArm:-1.5, thigh:-2 },
    saAdjust: { seam:-0.25, neckline:0, hemTop:0, hemBottom:-0.5 },
    notes: "Great recovery. Often used for cuffs, bands, and fitted tops. Use serger. Allow fabric to relax before cutting."
  },
  "french_terry": {
    label: "French Terry / Sweatshirt Fleece",
    description: "Medium stretch with some bulk — moderate ease reduction",
    easeAdjust: { chest:-0.5, waist:-0.25, hip:-0.5, upperArm:-0.5, thigh:-0.5 },
    saAdjust: { seam:0, neckline:0, hemTop:0, hemBottom:0 },
    notes: "Has loft — account for fabric thickness in closures. Serge or use stretch stitch. Good for casual tops, joggers, hoodies."
  },
  "polar_fleece": {
    label: "Polar Fleece / Microfleece",
    description: "Bulky, no fray — increase ease for layering",
    easeAdjust: { chest:1, waist:0.5, hip:1, upperArm:0.5, thigh:0.5 },
    saAdjust: { seam:-0.25, neckline:0, hemTop:-0.5, hemBottom:-1 },
    notes: "Does not fray — can use 3/8\" SA or even leave edges raw. No hemming needed on many projects. Reduce hem allowance. Use walking foot."
  },
  "denim": {
    label: "Denim (Light to Heavy Weight)",
    description: "Sturdy woven — increase SA for flat-felled seams",
    easeAdjust: { chest:0.5, waist:0.5, hip:0.5, upperArm:0.5, thigh:0.5 },
    saAdjust: { seam:0.375, neckline:0, hemTop:0, hemBottom:0.5 },
    notes: "Use 1\" SA for flat-felled seams (jeans construction). Use denim needle (size 16/100). Pre-wash to account for shrinkage. Topstitch with heavy-duty thread."
  },
  "corduroy": {
    label: "Corduroy / Velveteen",
    description: "Napped woven — cut all pieces in same direction",
    easeAdjust: { chest:0.25, waist:0, hip:0.25, upperArm:0.25, thigh:0.25 },
    saAdjust: { seam:0, neckline:0, hemTop:0, hemBottom:0 },
    notes: "NAP LAYOUT required — all pattern pieces must run in the same direction (adds ~15% extra yardage). Use with-nap cutting layout. Press on velvet board or towel."
  },
  "lightweight_sheer": {
    label: "Lightweight / Sheer (Voile, Lawn, Chiffon, Batiste)",
    description: "Delicate — use French seams requiring extra SA",
    easeAdjust: { chest:0, waist:0, hip:0, upperArm:0, thigh:0 },
    saAdjust: { seam:0.375, neckline:0.125, hemTop:1, hemBottom:1.5 },
    notes: "Use French seams (1\" total SA needed — trim first pass to 1/8\", enclose at 3/8\"). Use rolled hem or narrow hem (extra hem allowance helps). Use sharp fine needle (size 8/60). Cut with rotary cutter on tissue paper for stability."
  },
  "linen": {
    label: "Linen / Linen Blends",
    description: "Natural woven — pre-wash for shrinkage, frays easily",
    easeAdjust: { chest:0.25, waist:0, hip:0.25, upperArm:0, thigh:0 },
    saAdjust: { seam:0, neckline:0, hemTop:0, hemBottom:0 },
    notes: "PRE-WASH 2–3 times (hot) to pre-shrink — linen can shrink 5–10%. Frays heavily; finish seams with serger or French seams. Press at high heat with steam."
  },
  "satin_silky": {
    label: "Satin / Silk / Charmeuse",
    description: "Slippery — extra care in cutting, may need French seams",
    easeAdjust: { chest:0, waist:0, hip:0, upperArm:0, thigh:0 },
    saAdjust: { seam:0.375, neckline:0.125, hemTop:0.5, hemBottom:1 },
    notes: "Pin within SA only (leaves marks). Cut with rotary cutter on tissue paper. Use French seams or Hong Kong finish. Rolled hem recommended. Use fine needle and silk thread."
  },
  "minky_plush": {
    label: "Minky / Plush / Cuddle Fabric",
    description: "Very thick pile — increase ease, use wider SA",
    easeAdjust: { chest:1.5, waist:1, hip:1.5, upperArm:1, thigh:1 },
    saAdjust: { seam:0, neckline:0, hemTop:-0.5, hemBottom:-1 },
    notes: "Thick pile eats SA — use walking foot. Cut from the back with rotary cutter. Shear pile from SA before sewing to reduce bulk. Often left unhemmed. Common for baby blankets, jackets, stuffed items."
  },
  "quilted": {
    label: "Pre-Quilted / Quilted Fabric",
    description: "Very bulky — significant ease increase needed",
    easeAdjust: { chest:2, waist:1.5, hip:2, upperArm:1.5, thigh:1.5 },
    saAdjust: { seam:0, neckline:0, hemTop:0, hemBottom:0 },
    notes: "Extremely bulky at seam intersections — grade seams (trim layers to different widths). Avoid gathers. Bind edges with bias tape instead of hemming. Great for jackets and vests."
  },
  "wool_coating": {
    label: "Wool / Melton / Coating",
    description: "Heavy outerwear — extra ease for layering underneath",
    easeAdjust: { chest:2.5, waist:1.5, hip:2, upperArm:1.5, thigh:1.5 },
    saAdjust: { seam:0, neckline:0, hemTop:0.5, hemBottom:0.5 },
    notes: "Use 1.5\" hem for weight. Grade and press seams open. Underline if scratchy. Use bound seams or Hong Kong finish. Interface all closures and collar. Pre-steam on bolt before cutting."
  }
};

// ─── SEAM ALLOWANCE DEFAULTS ───────────

const SEAM_ALLOWANCES = {
  standard: {
    seam: 0.625,        // 5/8"
    neckline: 0.375,    // 3/8"
    hemTop: 1.0,        // 1"
    hemBottom: 1.5,     // 1-1/2"
    hemSleeve: 1.0      // 1"
  }
};

// ─── PATTERN CATALOG ───────────────────

const PATTERN_CATALOG = {
  tops: [
    { id:"t-shirt", name:"Classic T-Shirt", category:"tops", description:"Relaxed fit crew neck tee with set-in sleeves", difficulty:"Beginner", fabrics:["jersey_knit","stretch_knit","french_terry"], image:"tshirt" },
    { id:"tank-top", name:"Tank Top", category:"tops", description:"Sleeveless with bound neckline and armholes", difficulty:"Beginner", fabrics:["jersey_knit","stretch_knit","cotton_woven","lightweight_sheer"], image:"tank" },
    { id:"henley", name:"Henley Top", category:"tops", description:"Crew neck with partial button placket", difficulty:"Intermediate", fabrics:["jersey_knit","french_terry","cotton_woven"], image:"henley" },
    { id:"button-up", name:"Button-Up Shirt", category:"tops", description:"Classic collared shirt with full button front", difficulty:"Intermediate", fabrics:["cotton_woven","linen","lightweight_sheer","denim"], image:"buttonup" },
    { id:"blouse", name:"Blouse", category:"tops", description:"Feminine top with gathered or darted shaping", difficulty:"Intermediate", fabrics:["cotton_woven","lightweight_sheer","satin_silky","linen"], image:"blouse" },
    { id:"hoodie", name:"Hoodie / Pullover", category:"tops", description:"Hooded sweatshirt with kangaroo pocket", difficulty:"Intermediate", fabrics:["french_terry","polar_fleece","jersey_knit"], image:"hoodie" },
    { id:"raglan", name:"Raglan Tee", category:"tops", description:"Diagonal sleeve seam from neckline to underarm", difficulty:"Beginner", fabrics:["jersey_knit","french_terry","stretch_knit"], image:"raglan" },
    { id:"peplum", name:"Peplum Top", category:"tops", description:"Fitted bodice with flared ruffle at waist", difficulty:"Intermediate", fabrics:["cotton_woven","jersey_knit","satin_silky"], image:"peplum" },
    { id:"tunic", name:"Tunic", category:"tops", description:"Extended length top falling below the hip", difficulty:"Beginner", fabrics:["cotton_woven","linen","jersey_knit","lightweight_sheer"], image:"tunic" },
    { id:"tie-front", name:"Tie-Front Top", category:"tops", description:"Cropped or waist-length top with front tie closure", difficulty:"Intermediate", fabrics:["cotton_woven","linen","lightweight_sheer","jersey_knit"], image:"tiefront" },
    { id:"peasant-top", name:"Peasant Top", category:"tops", description:"Off-shoulder or elastic neckline with billowy sleeves", difficulty:"Beginner", fabrics:["cotton_woven","lightweight_sheer","linen"], image:"peasanttop" },
    { id:"vest", name:"Vest", category:"tops", description:"Sleeveless layering piece, lined or unlined", difficulty:"Beginner", fabrics:["quilted","polar_fleece","denim","wool_coating","cotton_woven"], image:"vest" },
    { id:"jacket", name:"Jacket", category:"tops", description:"Structured outerwear with collar and closures", difficulty:"Advanced", fabrics:["denim","wool_coating","quilted","corduroy","polar_fleece"], image:"jacket" },
    { id:"romper-top", name:"Onesie / Bodysuit", category:"tops", description:"Snap-crotch bodysuit for infants", difficulty:"Beginner", fabrics:["jersey_knit","stretch_knit"], ageLimit:["infant","toddler"], image:"onesie" },
  ],
  bottoms: [
    { id:"elastic-pants", name:"Elastic Waist Pants", category:"bottoms", description:"Pull-on pants with enclosed elastic waistband", difficulty:"Beginner", fabrics:["cotton_woven","jersey_knit","french_terry","corduroy","denim"], image:"elasticpants" },
    { id:"joggers", name:"Joggers", category:"bottoms", description:"Tapered leg with ribbed cuffs and elastic waist", difficulty:"Beginner", fabrics:["french_terry","jersey_knit","stretch_knit"], image:"joggers" },
    { id:"leggings", name:"Leggings", category:"bottoms", description:"Fitted stretch pants with elastic waist", difficulty:"Beginner", fabrics:["stretch_knit","jersey_knit"], image:"leggings" },
    { id:"jeans", name:"Jeans / Pants with Fly", category:"bottoms", description:"Structured pants with zipper fly and pockets", difficulty:"Advanced", fabrics:["denim","corduroy","cotton_woven"], image:"jeans" },
    { id:"shorts", name:"Shorts", category:"bottoms", description:"Above-knee length with elastic or flat waist", difficulty:"Beginner", fabrics:["cotton_woven","jersey_knit","denim","linen","french_terry"], image:"shorts" },
    { id:"overalls", name:"Overalls / Dungarees", category:"bottoms", description:"Bib-front with adjustable shoulder straps", difficulty:"Intermediate", fabrics:["denim","corduroy","cotton_woven"], image:"overalls" },
    { id:"bloomers", name:"Bloomers / Diaper Cover", category:"bottoms", description:"Gathered leg openings with elastic waist", difficulty:"Beginner", fabrics:["cotton_woven","jersey_knit","lightweight_sheer"], ageLimit:["infant","toddler"], image:"bloomers" },
  ],
  dresses: [
    { id:"dress-aline", name:"A-Line Dress", category:"dresses", description:"Fitted bodice with gently flared skirt, versatile and flattering", difficulty:"Intermediate", fabrics:["cotton_woven","linen","lightweight_sheer","satin_silky","jersey_knit"], image:"dress" },
    { id:"dress-shift", name:"Shift Dress", category:"dresses", description:"Straight, unfitted silhouette with minimal darts — simple and chic", difficulty:"Beginner", fabrics:["cotton_woven","linen","jersey_knit","lightweight_sheer"], image:"dress" },
    { id:"dress-wrap", name:"Wrap Dress", category:"dresses", description:"Crossover bodice with tie closure at the waist", difficulty:"Intermediate", fabrics:["jersey_knit","cotton_woven","lightweight_sheer","satin_silky"], image:"dress" },
    { id:"dress-empire", name:"Empire Waist Dress", category:"dresses", description:"High waistline just below the bust with flowing skirt", difficulty:"Intermediate", fabrics:["cotton_woven","lightweight_sheer","satin_silky","linen"], image:"dress" },
    { id:"dress-shirt", name:"Shirt Dress", category:"dresses", description:"Button-front dress with collar and optional belt", difficulty:"Intermediate", fabrics:["cotton_woven","linen","denim","lightweight_sheer"], image:"dress" },
    { id:"dress-tiered", name:"Tiered Dress", category:"dresses", description:"Multiple gathered tiers for volume and movement", difficulty:"Intermediate", fabrics:["cotton_woven","lightweight_sheer","linen","jersey_knit"], image:"dress" },
    { id:"dress-fit-flare", name:"Fit & Flare Dress", category:"dresses", description:"Fitted bodice with dramatic flared circle or half-circle skirt", difficulty:"Advanced", fabrics:["cotton_woven","satin_silky","jersey_knit"], image:"dress" },
    { id:"dress-maxi", name:"Maxi Dress", category:"dresses", description:"Full-length dress with relaxed or fitted bodice", difficulty:"Beginner", fabrics:["jersey_knit","cotton_woven","lightweight_sheer","linen"], image:"dress" },
    { id:"dress-sundress", name:"Sundress", category:"dresses", description:"Sleeveless summer dress with straps or strapless bodice", difficulty:"Beginner", fabrics:["cotton_woven","linen","lightweight_sheer"], image:"dress" },
    { id:"romper", name:"Romper / Jumpsuit", category:"dresses", description:"One-piece garment with bodice and shorts or pants", difficulty:"Intermediate", fabrics:["cotton_woven","jersey_knit","linen","denim"], image:"onesie" },
  ],
  skirts: [
    { id:"skirt-gathered", name:"Gathered Skirt", category:"skirts", description:"Simple gathered skirt with elastic waist — easiest skirt to sew", difficulty:"Beginner", fabrics:["cotton_woven","lightweight_sheer","linen","satin_silky","corduroy"], image:"gatheredskirt" },
    { id:"skirt-aline", name:"A-Line Skirt", category:"skirts", description:"Fitted waist flaring gently to hem for a classic silhouette", difficulty:"Intermediate", fabrics:["cotton_woven","denim","corduroy","linen","wool_coating"], image:"alineskirt" },
    { id:"skirt-circle", name:"Circle Skirt", category:"skirts", description:"Full circle of fabric for maximum twirl and drape", difficulty:"Intermediate", fabrics:["cotton_woven","lightweight_sheer","satin_silky","jersey_knit"], image:"circleskirt" },
    { id:"skirt-wrap", name:"Wrap Skirt", category:"skirts", description:"Overlapping front panel secured with ties or buttons", difficulty:"Beginner", fabrics:["cotton_woven","linen","denim","lightweight_sheer"], image:"wrapskirt" },
    { id:"skirt-pencil", name:"Pencil Skirt", category:"skirts", description:"Fitted straight skirt tapering slightly at the knee", difficulty:"Intermediate", fabrics:["cotton_woven","denim","wool_coating","stretch_knit"], image:"alineskirt" },
    { id:"skirt-tiered", name:"Tiered / Prairie Skirt", category:"skirts", description:"Multiple gathered tiers creating a boho silhouette", difficulty:"Beginner", fabrics:["cotton_woven","lightweight_sheer","linen"], image:"gatheredskirt" },
    { id:"skirt-maxi", name:"Maxi Skirt", category:"skirts", description:"Ankle-length skirt in gathered, A-line, or straight cut", difficulty:"Beginner", fabrics:["cotton_woven","jersey_knit","linen","lightweight_sheer"], image:"gatheredskirt" },
    { id:"skirt-pleated", name:"Pleated Skirt", category:"skirts", description:"Uniform knife or box pleats for structured volume", difficulty:"Advanced", fabrics:["cotton_woven","wool_coating","satin_silky"], image:"alineskirt" },
  ]
};

// ─── BUILDER OPTIONS ───────────────────

const BUILDER_OPTIONS = {
  garmentType: ["Top","Dress","Bottom","Skirt"],
  bodiceStyle: ["Fitted","Relaxed","Oversized","Cropped","Empire Waist","Peplum","Wrap","Tie-Front"],
  neckline: ["Crew Neck","V-Neck","Scoop Neck","Square Neck","Boat Neck","Sweetheart","Off-Shoulder","Peter Pan Collar","Mandarin Collar","Shirt Collar","Hood"],
  sleeveStyle: ["Sleeveless","Cap Sleeve","Short Sleeve","3/4 Sleeve","Long Sleeve","Bell Sleeve","Puff Sleeve","Raglan Sleeve","Bishop Sleeve","Flutter Sleeve","Lantern Sleeve"],
  closure: ["None (Pull-on)","Button Front","Button Back","Zipper Back","Zipper Side","Zipper Front","Snap Buttons","Ties/Bow","Wrap Tie","Velcro","Hook & Eye","Drawstring Neck"],
  bottomStyle: ["Straight Leg","Tapered/Jogger","Wide Leg","Flared","Shorts","Capri","Overalls"],
  skirtStyle: ["A-Line","Gathered","Circle","Half-Circle","Wrap","Pencil/Straight","Tiered/Prairie","Pleated","High-Low"],
  waistband: ["Elastic Enclosed","Elastic Fold-Over","Flat Waistband","Yoga/Fold-Down","Drawstring","Ribbed Band","Faced Waist"],
  hemFinish: ["Standard Hem","Rolled Hem","Band/Cuff","Ruffle","Raw Edge","Lettuce Edge","Bias Bound","Scalloped"],
  embellishments: ["None","Pockets (Patch)","Pockets (Welt)","Pockets (Side Seam)","Ruffle Trim","Lace Trim","Ribbon/Bow","Appliqué","Piping","Pintucks","Pleats","Gathers","Contrast Panels","Hood","Kangaroo Pocket","Peter Pan Collar","Tie Belt","Sash","Buttons (Decorative)"],
  length: {
    top: ["Crop (Above Waist)","Waist Length","Hip Length","Tunic (Mid-Thigh)"],
    dress: ["Mini (Mid-Thigh)","Above Knee","Knee Length","Midi (Mid-Calf)","Maxi (Ankle)","Floor Length"],
    bottom: ["Short (Mid-Thigh)","Bermuda (Above Knee)","Capri (Mid-Calf)","Ankle Length","Full Length"],
    skirt: ["Mini (Mid-Thigh)","Above Knee","Knee Length","Midi (Mid-Calf)","Maxi (Ankle)"]
  }
};

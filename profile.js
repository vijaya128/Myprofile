(function () {
  "use strict";

  const PROFILE_STORAGE_KEY = "gcet_faculty_profile_v1";
  const PHOTO_STORAGE_KEY = "gcet_faculty_photo_sc1672";

  const DEFAULT_PROFILE = {
    institution: {
      name: "Geethanjali College of Engineering and Technology",
      accreditations:
        "UGC Autonomous · NAAC A+ Grade · NBA Accredited (CSE, EEE, ECE) · Approved by AICTE · Affiliated to JNTUH",
      address: "Cheeryal (V), Keesara (M), Medchal-Malkajgiri Dist., Telangana - 501301"
    },
    personal: {
      name: "Vijaya Alukapelly",
      initials: "VA",
      designation: "Assistant Professor",
      department: "CSE",
      dateOfJoining: "4/4/2022",
      specialization: "",
      jntuhId: "",
      staffCode: "SC1672",
      email: "Evijaya.cse@gcet.edu.in",
      subjectsSummary: ["OS", "DAA", "DM", "CN", "PPL", "SE", "DS", "Python", "JAVA"]
    },
    experience: {
      teaching: { years: 15, months: 3 },
      total: { years: 15, months: 3 }
    },
    guidance: [{ category: "UG Projects", completed: 10, ongoing: 2 }],
    researchProfiles: [
      {
        label: "ORCID ID",
        id: "0009-0008-9491-7886",
        url: "https://orcid.org/0009-0008-9491-7886"
      },
      {
        label: "Google Scholar",
        id: "NumB_j8AAAAJ",
        url: "https://scholar.google.com/citations?user=NumB_j8AAAAJ&hl=en&authuser=4"
      },
      {
        label: "Scopus Author ID",
        id: "59680440400",
        url: "https://www.scopus.com/authid/detail.uri?authorId=59680440400"
      },
      {
        label: "ResearchGate",
        id: "Vijaya-Alukapelly",
        url: "https://www.researchgate.net/profile/Vijaya-Alukapelly?ev=hdr_xprf"
      },
      {
        label: "Vidwan ID",
        id: "453455",
        url: "https://vidwan.inflibnet.ac.in/profile/453455"
      }
    ],
    publications: [
      {
        id: 1,
        title:
          "A Dynamic Resource Management and Latency-Energy Optimization Architecture for Next-Generation Vehicular Cloud Networks",
        year: 2026,
        indexing: "Scopus",
        doi: "10.1109/ICISCN67954.2026.11566296",
        url: "https://doi.org/10.1109/ICISCN67954.2026.11566296"
      },
      {
        id: 2,
        title:
          "An Intelligent Multilayer Task Offloading and Scheduling Framework for Energy-Efficient Vehicular Cloud Computing",
        year: 2026,
        indexing: "Scopus",
        doi: "10.1109/ICISCN67954.2026.11566228",
        url: "https://doi.org/10.1109/ICISCN67954.2026.11566228"
      },
      {
        id: 3,
        title:
          "GENERATIVE ADVERSARIAL NETWORKS FOR CYBER THREAT SIMULATION AND DEFENCE STRATEGIES",
        year: 2025,
        indexing: "Scopus",
        doi: "JATIT Vol. 103 No. 4",
        url: "https://www.jatit.org/volumes/Vol103No4/19Vol103No4.pdf"
      },
      {
        id: 4,
        title:
          "An Explainable AI - Driven Ensemble Model for Improved Heart Disease Diagnosis",
        year: 2025,
        indexing: "Scopus",
        doi: "10.1109/ICANCS65819.2025.11377960",
        url: "https://doi.org/10.1109/icancs65819.2025.11377960"
      },
      {
        id: 6,
        title:
          "Federated Contrastive Learning for Malware Detection in TLS/QUIC Traffic Without Decryption",
        year: 2025,
        indexing: "Scopus",
        doi: "10.1109/ICOSEC67334.2025.11459570",
        url: "https://doi.org/10.1109/ICOSEC67334.2025.11459570"
      }
    ],
    patents: [
      {
        title:
          "Cloud Computing Adoption Framework for SMEs: A Risk-Based Approach using Fuzzy Logic and Decision Trees",
        applicationNo: "202631081978 A",
        inventors: "Vijaya Alukapelly",
        status: "Published",
        year: 2026
      }
    ],
    courses: [
      { subject: "DM", programme: "B.Tech", semester: "B.Tech-I_II", years: "2022-2023" },
      { subject: "DBMS", programme: "B.Tech", semester: "B.Tech-II-I", years: "2022-2023" },
      { subject: "DAA", programme: "B.Tech", semester: "B.Tech-II-II", years: "2023-2024, 2024-2025, 2025-2026" },
      { subject: "SE", programme: "B.Tech", semester: "B.Tech-III-I", years: "2023-2024" },
      { subject: "PPL", programme: "B.Tech", semester: "B.Tech-II-II", years: "2024-2025" },
      { subject: "CN", programme: "B.Tech", semester: "B.Tech-III-I", years: "2024-2025, 2025-2026, 2026-2027" },
      { subject: "Advanced Algorithms", programme: "M.Tech", semester: "M.Tech", years: "2024-2025" }
    ],
    fdps: [
      {
        programme:
          "Recent Trends and Future Perspective Of AI in Image Processing-Tools,Techniques and Applications:Research Perspective",
        organizer: "S.A Engineering College",
        duration: "13th to 17th October 2025",
        year: 2025
      },
      {
        programme: "Fundamentals of Python Programming",
        organizer: "E&ICT Academy, IIT Kanpur",
        duration: "17th to 22nd February 2025",
        year: 2025
      },
      {
        programme: "NEP 2020 Orientation & Sensitization Programme",
        organizer: "Malaviya Mission Teacher Training Program",
        duration: "2nd June to 13th June 2025",
        year: 2025
      },
      {
        programme: "Quantum Computing and Quantum Machine Learning",
        organizer: "VNRVJIET",
        duration: "26th to 31st October 2026",
        year: 2026
      },
      {
        programme: "Advanced Generative AI and Context Engineering",
        organizer: "Innomatics Research Lab",
        duration: "18th May to 22nd May 2026",
        year: 2026
      },
      {
        programme:
          "Artificial Intelligence in Healthcare-Intelligent Systems and Applications for Modern Medical Needs",
        organizer: "Dr. Madhan Institute of Future",
        duration: "5th to 10th January",
        year: 2026
      },
      {
        programme: "Cloud Computing",
        organizer:
          "Geetanjali Institute of Technical Studies Udaipur; Sri Siddhartha Institute of Technology (SSIT), Tumkur; BNM Institute of Technology, Bangalore; in collaboration with ExcelR Edtech Pvt. Ltd.",
        duration: "19th to 23rd January 2026",
        year: 2026
      }
    ],
    education: [
      { degree: "M.Tech", specialization: "CSE", institution: "Osmania University", year: "2009" },
      { degree: "B.Tech", specialization: "CSE", institution: "JNTUH", year: "2001" },
      { degree: "Intermediate", specialization: "MPC", institution: "Intermediate Board", year: "1997" },
      { degree: "SSC", specialization: "-", institution: "SSC Board", year: "1995" }
    ],
    memberships: [{ organization: "CSI", type: "", year: "2026" }],
    skills: [{ name: "Packet Tracer Network Simulator", details: "" }],
    extraSections: []
  };

  let currentProfile = cloneProfile(DEFAULT_PROFILE);

  const state = {
    pubYear: "All",
    pubQuery: "",
    courseProg: "All",
    fdpYear: "All",
    fdpQuery: "",
    activeCitePub: null
  };

  function cloneProfile(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((key) => {
        if (key === "className") node.className = attrs[key];
        else if (key === "text") node.textContent = attrs[key];
        else if (key.startsWith("on") && typeof attrs[key] === "function") {
          node.addEventListener(key.slice(2).toLowerCase(), attrs[key]);
        } else {
          node.setAttribute(key, attrs[key]);
        }
      });
    }
    if (children) {
      const list = Array.isArray(children) ? children : [children];
      list.forEach((child) => {
        if (child === null || child === undefined) return;
        node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
      });
    }
    return node;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast((label || "Text") + " copied to clipboard"),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast((label || "Text") + " copied to clipboard");
    } catch (_) {
      showToast("Unable to copy automatically");
    }
    document.body.removeChild(ta);
  }

  // ---------- Pure Vanilla JS ZIP & DOCX Reader ----------

  function findEndOfCentralDirectory(bytes) {
    const minOffset = Math.max(0, bytes.length - 65557);
    for (let i = bytes.length - 22; i >= minOffset; i--) {
      if (
        bytes[i] === 0x50 &&
        bytes[i + 1] === 0x4b &&
        bytes[i + 2] === 0x05 &&
        bytes[i + 3] === 0x06
      ) {
        return i;
      }
    }
    return -1;
  }

  async function inflateRaw(compressedBytes) {
    if (typeof DecompressionStream === "undefined") {
      throw new Error("Browser does not support DecompressionStream for .docx parsing.");
    }
    const stream = new Blob([compressedBytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    const buf = await new Response(stream).arrayBuffer();
    return new Uint8Array(buf);
  }

  async function readDocxEntries(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const view = new DataView(arrayBuffer);
    const eocdOffset = findEndOfCentralDirectory(bytes);
    if (eocdOffset === -1) {
      throw new Error("Invalid .docx file (ZIP central directory not found).");
    }

    const totalEntries = view.getUint16(eocdOffset + 10, true);
    const centralDirOffset = view.getUint32(eocdOffset + 16, true);
    const decoder = new TextDecoder("utf-8");
    const entries = {};

    let offset = centralDirOffset;
    for (let i = 0; i < totalEntries; i++) {
      if (view.getUint32(offset, true) !== 0x02014b50) break;
      const compressionMethod = view.getUint16(offset + 10, true);
      const compressedSize = view.getUint32(offset + 20, true);
      const nameLen = view.getUint16(offset + 28, true);
      const extraLen = view.getUint16(offset + 30, true);
      const commentLen = view.getUint16(offset + 32, true);
      const localHeaderOffset = view.getUint32(offset + 42, true);
      const name = decoder.decode(bytes.subarray(offset + 46, offset + 46 + nameLen));

      offset += 46 + nameLen + extraLen + commentLen;

      if (name.endsWith("/")) continue;
      if (view.getUint32(localHeaderOffset, true) !== 0x04034b50) continue;

      const localNameLen = view.getUint16(localHeaderOffset + 26, true);
      const localExtraLen = view.getUint16(localHeaderOffset + 28, true);
      const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
      const compressed = bytes.subarray(dataStart, dataStart + compressedSize);

      let contentBytes;
      if (compressionMethod === 0) {
        contentBytes = compressed;
      } else if (compressionMethod === 8) {
        contentBytes = await inflateRaw(compressed);
      } else {
        continue;
      }

      entries[name] = contentBytes;
    }

    return entries;
  }

  function formatNameNice(raw) {
    const cleaned = (raw || "").trim();
    if (!cleaned) return "Faculty Member";
    if (cleaned.toLowerCase().replace(/\s+/g, "") === "vijayaalukapelly") {
      return "Vijaya Alukapelly";
    }
    if (!cleaned.includes(" ") && /[a-z][A-Z]/.test(cleaned)) {
      return cleaned.replace(/([a-z])([A-Z])/g, "$1 $2");
    }
    return cleaned.replace(/\b[a-z]/g, (ch) => ch.toUpperCase());
  }

  function formatDesignationNice(raw) {
    const cleaned = (raw || "").trim();
    if (/^assis\s*professor$/i.test(cleaned)) return "Assistant Professor";
    if (/^assoc\s*professor$/i.test(cleaned)) return "Associate Professor";
    return cleaned;
  }

  function makeInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "FP";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function splitSubjectsSummary(raw) {
    if (!raw) return [];
    const tokens = raw
      .split(/[,;/]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const expanded = [];
    tokens.forEach((tok) => {
      if (tok.toUpperCase() === "PPLSE") {
        expanded.push("PPL", "SE");
      } else {
        expanded.push(tok);
      }
    });
    return expanded;
  }

  function parseParagraphInfo(pNode, relsMap) {
    let text = "";
    const links = [];
    const imageIds = [];

    function walk(node) {
      if (node.nodeType !== 1) return;
      const ln = node.localName;
      if (ln === "t") {
        text += node.textContent || "";
        return;
      }
      if (ln === "tab") {
        text += " ";
        return;
      }
      if (ln === "br") {
        text += "\n";
        return;
      }
      if (ln === "hyperlink") {
        const rid =
          node.getAttribute("r:id") ||
          node.getAttributeNS(
            "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
            "id"
          );
        if (rid && relsMap[rid]) {
          links.push(relsMap[rid]);
        }
      }
      if (ln === "blip") {
        const embed =
          node.getAttribute("r:embed") ||
          node.getAttributeNS(
            "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
            "embed"
          );
        if (embed && relsMap[embed]) {
          imageIds.push(relsMap[embed]);
        }
      }
      Array.from(node.children).forEach(walk);
    }

    walk(pNode);
    return { text: text.trim(), links, imageIds };
  }

  function parseTableRows(tblNode, relsMap) {
    const rows = [];
    Array.from(tblNode.children).forEach((child) => {
      if (child.localName !== "tr") return;
      const cells = [];
      Array.from(child.children).forEach((tc) => {
        if (tc.localName !== "tc") return;
        const pTexts = [];
        const links = [];
        const images = [];
        Array.from(tc.children).forEach((p) => {
          if (p.localName !== "p") return;
          const info = parseParagraphInfo(p, relsMap);
          if (info.text) pTexts.push(info.text);
          info.links.forEach((l) => links.push(l));
          info.images = info.imageIds;
          info.imageIds.forEach((im) => images.push(im));
        });
        cells.push({
          text: pTexts.join(" ").trim(),
          parts: pTexts,
          links,
          images
        });
      });
      rows.push(cells);
    });
    return rows;
  }

  function isBlankRow(cells, startIdx) {
    for (let i = startIdx; i < cells.length; i++) {
      const val = (cells[i].text || "").trim();
      if (val && val !== "-") return false;
    }
    return true;
  }

  function normalizeUrl(raw) {
    const s = (raw || "").trim();
    if (!s) return "";
    if (/^https?:\/\//i.test(s)) return s;
    if (/^10\.\d{4,9}\//i.test(s)) return "https://doi.org/" + s;
    return "";
  }

  function mimeFromPath(path) {
    const lower = path.toLowerCase();
    if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
    if (lower.endsWith(".gif")) return "image/gif";
    if (lower.endsWith(".webp")) return "image/webp";
    return "image/png";
  }

  function bytesToDataUrl(bytes, mime) {
    let binary = "";
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    return "data:" + mime + ";base64," + btoa(binary);
  }

  async function parseFacultyDocx(arrayBuffer) {
    const entries = await readDocxEntries(arrayBuffer);
    if (!entries["word/document.xml"]) {
      throw new Error("Missing word/document.xml inside .docx archive.");
    }

    const decoder = new TextDecoder("utf-8");
    const parser = new DOMParser();

    const relsMap = {};
    if (entries["word/_rels/document.xml.rels"]) {
      const relsXml = decoder.decode(entries["word/_rels/document.xml.rels"]);
      const relsDoc = parser.parseFromString(relsXml, "text/xml");
      Array.from(relsDoc.getElementsByTagName("Relationship")).forEach((rel) => {
        const id = rel.getAttribute("Id");
        const target = rel.getAttribute("Target");
        if (id && target) relsMap[id] = target;
      });
    }

    const docXml = decoder.decode(entries["word/document.xml"]);
    const doc = parser.parseFromString(docXml, "text/xml");
    const body = doc.getElementsByTagNameNS("*", "body")[0];
    if (!body) {
      throw new Error("Could not find document body in .docx.");
    }

    const headerParas = [];
    const sections = {};
    let currentSection = null;
    let seenBannerTitle = false;

    Array.from(body.children).forEach((node) => {
      if (node.localName === "p") {
        const info = parseParagraphInfo(node, relsMap);
        const text = info.text;
        if (!text) return;

        const secMatch = text.match(/^(\d+)\.\s+(.+)$/);
        if (secMatch) {
          currentSection = { num: Number(secMatch[1]), title: secMatch[2].trim(), tables: [] };
          sections[currentSection.num] = currentSection;
          seenBannerTitle = true;
          return;
        }

        if (!seenBannerTitle) {
          if (/^FACULTY PROFILE$/i.test(text)) {
            seenBannerTitle = true;
          } else {
            headerParas.push(text);
          }
        }
      } else if (node.localName === "tbl") {
        const rows = parseTableRows(node, relsMap);
        if (currentSection) {
          currentSection.tables.push(rows);
        }
      }
    });

    const parsed = cloneProfile(DEFAULT_PROFILE);
    parsed.extraSections = [];

    if (headerParas.length > 0) {
      parsed.institution.name = headerParas[0];
      const accParts = headerParas.slice(1, -1);
      if (accParts.length > 0) parsed.institution.accreditations = accParts.join(" · ");
      if (headerParas.length > 1) {
        parsed.institution.address = headerParas[headerParas.length - 1];
      }
    }

    // 1. Personal Information
    let extractedPhotoDataUrl = null;
    if (sections[1] && sections[1].tables[0]) {
      const rows = sections[1].tables[0];
      rows.forEach((cells) => {
        cells.forEach((c) => {
          if (c.images && c.images.length > 0 && !extractedPhotoDataUrl) {
            const mediaTarget = c.images[0];
            const zipPath = mediaTarget.startsWith("word/")
              ? mediaTarget
              : "word/" + mediaTarget.replace(/^\/+/, "");
            if (entries[zipPath]) {
              extractedPhotoDataUrl = bytesToDataUrl(entries[zipPath], mimeFromPath(zipPath));
            }
          }
        });
        if (cells.length < 2) return;
        const label = cells[0].text.toLowerCase();
        const val = cells[1].text.trim();
        if (label.includes("name of the faculty")) {
          parsed.personal.name = formatNameNice(val);
          parsed.personal.initials = makeInitials(parsed.personal.name);
        } else if (label.includes("designation")) {
          parsed.personal.designation = formatDesignationNice(val);
        } else if (label === "department") {
          parsed.personal.department = val;
        } else if (label.includes("date of joining")) {
          parsed.personal.dateOfJoining = val;
        } else if (label.includes("specialization")) {
          parsed.personal.specialization = val;
        } else if (label.includes("subjects taught")) {
          parsed.personal.subjectsSummary = splitSubjectsSummary(val);
        } else if (label.includes("jntuh")) {
          parsed.personal.jntuhId = val;
        } else if (label.includes("staff code")) {
          parsed.personal.staffCode = val;
        } else if (label.includes("email")) {
          parsed.personal.email = val;
        }
      });
    }

    // 2. Educational Qualifications
    if (sections[2] && sections[2].tables[0]) {
      parsed.education = sections[2].tables[0]
        .slice(1)
        .filter((cells) => cells.length >= 5 && !isBlankRow(cells, 1))
        .map((cells) => ({
          degree: cells[1].text,
          specialization: cells[2].text,
          institution: cells[3].text,
          year: cells[4].text
        }));
    }

    // 3. Research Interests
    if (sections[3] && sections[3].tables[0]) {
      const items = sections[3].tables[0]
        .slice(1)
        .filter((cells) => cells.length >= 2 && !isBlankRow(cells, 1))
        .map((cells) => [cells[1].text, cells[2] ? cells[2].text : ""]);
      if (items.length > 0) {
        parsed.extraSections.push({
          title: "Research Interests & Specialization",
          headers: ["Research Area / Specialization", "Description / Keywords"],
          rows: items
        });
      }
    }

    // 4. Research Profiles
    if (sections[4] && sections[4].tables[0]) {
      parsed.researchProfiles = sections[4].tables[0]
        .slice(1)
        .filter((cells) => cells.length >= 2 && cells[1].text.trim())
        .map((cells) => {
          const label = cells[0].text.replace(/\s*\/\s*Profile$/i, "").trim();
          const urlFromLink = cells[1].links[0] || "";
          const urlFromText =
            (cells[1].text.match(/https?:\/\/\S+/i) || [""])[0];
          const url = urlFromLink || urlFromText;
          let idText = cells[1].parts[0] || cells[1].text;
          idText = idText.replace(/https?:\/\/\S+/gi, "").trim();
          if (idText.startsWith("ev=")) idText = parsed.personal.name.replace(/\s+/g, "-");
          if (!idText && url) idText = "View Profile";
          return { label, id: idText, url };
        });
    }

    // 5. Subjects Taught
    if (sections[5] && sections[5].tables[0]) {
      parsed.courses = sections[5].tables[0]
        .slice(1)
        .filter((cells) => cells.length >= 4 && !isBlankRow(cells, 1))
        .map((cells) => {
          const sem = cells[2].text;
          const programme = /m\.?\s*tech/i.test(sem) ? "M.Tech" : "B.Tech";
          return {
            subject: cells[1].text,
            programme,
            semester: sem,
            years: cells[3].text
          };
        });
    }

    // 6. Publications
    if (sections[6] && sections[6].tables[0]) {
      parsed.publications = sections[6].tables[0]
        .slice(1)
        .filter((cells) => cells.length >= 5 && !isBlankRow(cells, 1))
        .map((cells, idx) => {
          const rawDoi = cells[4].text.trim();
          const url = cells[4].links[0] || normalizeUrl(rawDoi);
          const yr = Number(cells[2].text.trim()) || cells[2].text.trim();
          return {
            id: Number(cells[0].text) || idx + 1,
            title: cells[1].text,
            year: yr,
            indexing: cells[3].text.trim() || "Indexed",
            doi: rawDoi || url,
            url
          };
        });
    }

    // 7. Patents
    if (sections[7] && sections[7].tables[0]) {
      parsed.patents = sections[7].tables[0]
        .slice(1)
        .filter((cells) => cells.length >= 6 && !isBlankRow(cells, 1))
        .map((cells) => ({
          title: cells[1].text,
          applicationNo: cells[2].text,
          inventors: formatNameNice(cells[3].text),
          status: cells[4].text,
          year: cells[5].text
        }));
    }

    // Optional Table Sections (8, 9, 11, 12, 17)
    const optionalMap = [
      { num: 8, title: "Funded Research Projects", headers: ["Project Title", "Funding Agency", "Amount", "Role", "Duration / Status"] },
      { num: 9, title: "Books & Book Chapters", headers: ["Title", "Publisher", "ISBN", "Year", "Role"] },
      { num: 11, title: "Awards & Recognitions", headers: ["Award / Recognition", "Awarding Organization", "Year"] },
      { num: 12, title: "Consultancy & Industry Collaborations", headers: ["Project / Activity", "Organization", "Role / Outcome", "Year"] },
      { num: 17, title: "Other Academic & Professional Contributions", headers: ["Contribution / Responsibility", "Institution / Organization", "Year"] }
    ];

    optionalMap.forEach((cfg) => {
      const sec = sections[cfg.num];
      if (!sec || !sec.tables[0]) return;
      const rows = sec.tables[0]
        .slice(1)
        .filter((cells) => cells.length >= 2 && !isBlankRow(cells, 0) && !isBlankRow(cells, 1))
        .map((cells) => cells.slice(1).map((c) => c.text));
      if (rows.length > 0) {
        parsed.extraSections.push({
          title: cfg.title,
          headers: cfg.headers,
          rows
        });
      }
    });

    // 10. Professional Memberships
    if (sections[10] && sections[10].tables[0]) {
      parsed.memberships = sections[10].tables[0]
        .slice(1)
        .filter((cells) => cells.length >= 4 && !isBlankRow(cells, 1))
        .map((cells) => ({
          organization: cells[1].text,
          type: cells[2].text,
          year: cells[3].text
        }));
    }

    // 13. Research Guidance
    if (sections[13] && sections[13].tables[0]) {
      parsed.guidance = sections[13].tables[0]
        .slice(1)
        .filter((cells) => cells.length >= 3 && !isBlankRow(cells, 0))
        .map((cells) => ({
          category: cells[0].text,
          completed: Number(cells[1].text) || 0,
          ongoing: Number(cells[2].text) || 0
        }));
    }

    // 14. Experience
    if (sections[14] && sections[14].tables[0]) {
      const exp = { teaching: { years: 0, months: 0 }, total: { years: 0, months: 0 } };
      sections[14].tables[0].slice(1).forEach((cells) => {
        if (cells.length < 3) return;
        const cat = cells[0].text.toLowerCase();
        const yrs = Number(cells[1].text) || 0;
        const mos = Number(cells[2].text) || 0;
        if (cat.includes("teaching")) exp.teaching = { years: yrs, months: mos };
        else if (cat.includes("total")) exp.total = { years: yrs, months: mos };
      });
      parsed.experience = exp;
    }

    // 15. FDPs, Workshops, Certifications
    if (sections[15] && sections[15].tables[0]) {
      parsed.fdps = sections[15].tables[0]
        .slice(1)
        .filter((cells) => cells.length >= 5 && !isBlankRow(cells, 1))
        .map((cells) => ({
          programme: cells[1].text.replace(/\bNEP\s*20220\b/i, "NEP 2020"),
          organizer: cells[2].text,
          duration: cells[3].text,
          year: Number(cells[4].text) || cells[4].text
        }));
    }

    // 16. Technical Skills
    if (sections[16] && sections[16].tables[0]) {
      parsed.skills = sections[16].tables[0]
        .slice(1)
        .filter((cells) => cells.length >= 2 && !isBlankRow(cells, 1))
        .map((cells) => ({
          name: cells[1].text,
          details: cells[2] ? cells[2].text : ""
        }));
    }

    return { profile: parsed, photoDataUrl: extractedPhotoDataUrl };
  }

  // ---------- Rendering ----------

  function renderInstitution() {
    const info = document.getElementById("institution-info");
    info.innerHTML = "";
    info.appendChild(el("h2", { text: currentProfile.institution.name }));
    info.appendChild(el("p", { text: currentProfile.institution.accreditations }));
    info.appendChild(el("p", { text: currentProfile.institution.address }));

    const footer = document.getElementById("page-footer");
    footer.textContent =
      currentProfile.personal.name +
      " · " +
      currentProfile.personal.designation +
      ", Dept. of " +
      currentProfile.personal.department +
      " · " +
      currentProfile.institution.name;
  }

  function renderAvatar() {
    const box = document.getElementById("avatar-box");
    const resetBtn = document.getElementById("photo-reset");
    const savedPhoto = localStorage.getItem(PHOTO_STORAGE_KEY);

    box.innerHTML = "";
    if (savedPhoto) {
      box.appendChild(
        el("img", {
          src: savedPhoto,
          alt: currentProfile.personal.name + " photograph"
        })
      );
      resetBtn.style.display = "inline-flex";
    } else {
      box.appendChild(el("span", { text: currentProfile.personal.initials }));
      box.appendChild(
        el("span", {
          className: "avatar-sub",
          text: "GCET · " + currentProfile.personal.department
        })
      );
      resetBtn.style.display = "none";
    }
  }

  function renderHero() {
    const p = currentProfile.personal;
    const container = document.getElementById("hero-details");
    container.innerHTML = "";

    const badges = el("div", { className: "hero-badge-row" }, [
      el("span", { className: "pill", text: "Department of " + p.department }),
      p.staffCode
        ? el("span", { className: "pill pill-accent", text: "Staff Code: " + p.staffCode })
        : null,
      el("span", { className: "pill pill-success", text: "UGC Autonomous · GCET" })
    ]);

    const name = el("h1", { className: "hero-name", text: p.name });
    const title = el("p", {
      className: "hero-title",
      text: p.designation + " · Department of " + p.department
    });

    const copyEmailBtn = el("button", {
      type: "button",
      className: "btn btn-outline btn-sm btn-copy-inline",
      text: "Copy",
      onClick: () => copyText(p.email, "Email ID")
    });

    const metaItems = [
      el("div", { className: "meta-item" }, [
        el("span", { className: "meta-label", text: "Official Email" }),
        el("span", { className: "meta-value" }, [
          el("a", { href: "mailto:" + p.email, text: p.email }),
          copyEmailBtn
        ])
      ]),
      el("div", { className: "meta-item" }, [
        el("span", { className: "meta-label", text: "Date of Joining" }),
        el("span", { className: "meta-value", text: p.dateOfJoining })
      ]),
      el("div", { className: "meta-item" }, [
        el("span", { className: "meta-label", text: "Total Teaching Experience" }),
        el("span", {
          className: "meta-value",
          text:
            currentProfile.experience.total.years +
            " Years, " +
            currentProfile.experience.total.months +
            " Months"
        })
      ])
    ];

    if (p.specialization) {
      metaItems.push(
        el("div", { className: "meta-item" }, [
          el("span", { className: "meta-label", text: "Specialization" }),
          el("span", { className: "meta-value", text: p.specialization })
        ])
      );
    }

    if (p.jntuhId) {
      metaItems.push(
        el("div", { className: "meta-item" }, [
          el("span", { className: "meta-label", text: "JNTUH Registration ID" }),
          el("span", { className: "meta-value", text: p.jntuhId })
        ])
      );
    }

    const metaGrid = el("div", { className: "hero-meta-grid" }, metaItems);

    const linksRow = el(
      "div",
      { className: "research-links-row" },
      currentProfile.researchProfiles.map((prof) =>
        el(
          "a",
          {
            href: prof.url || "#",
            target: prof.url ? "_blank" : "_self",
            rel: "noopener noreferrer",
            className: "profile-chip",
            title: prof.label + ": " + prof.id
          },
          [
            el("span", { text: prof.label }),
            el("span", {
              style: "color:var(--text-muted);font-weight:500;",
              text: "· " + prof.id
            })
          ]
        )
      )
    );

    container.appendChild(badges);
    container.appendChild(name);
    container.appendChild(title);
    container.appendChild(metaGrid);
    container.appendChild(linksRow);
  }

  function renderStats() {
    const grid = document.getElementById("stats-grid");
    grid.innerHTML = "";

    const completedGuided = currentProfile.guidance.reduce((sum, g) => sum + g.completed, 0);
    const ongoingGuided = currentProfile.guidance.reduce((sum, g) => sum + g.ongoing, 0);
    const totalGuided = completedGuided + ongoingGuided;

    const stats = [
      {
        value: currentProfile.experience.total.years + "+ Yrs",
        label: "Teaching Experience",
        sub:
          currentProfile.experience.total.years +
          " Years, " +
          currentProfile.experience.total.months +
          " Months"
      },
      {
        value: String(currentProfile.publications.length),
        label: "Publications",
        sub: "Scopus Indexed Research"
      },
      {
        value: String(currentProfile.patents.length),
        label: currentProfile.patents.length === 1 ? "Patent" : "Patents",
        sub:
          currentProfile.patents[0]
            ? currentProfile.patents[0].applicationNo + " (" + currentProfile.patents[0].year + ")"
            : "Intellectual Property"
      },
      {
        value: String(totalGuided),
        label: "Projects Guided",
        sub: completedGuided + " Completed · " + ongoingGuided + " Ongoing"
      },
      {
        value: String(currentProfile.fdps.length),
        label: "FDPs & Certifications",
        sub: "Workshops & Faculty Training"
      }
    ];

    stats.forEach((s) => {
      grid.appendChild(
        el("div", { className: "stat-card" }, [
          el("div", { className: "stat-value", text: s.value }),
          el("div", { className: "stat-label", text: s.label }),
          el("div", { className: "stat-sub", text: s.sub })
        ])
      );
    });
  }

  function renderPublicationYearTabs() {
    const years = ["All"].concat(
      Array.from(new Set(currentProfile.publications.map((p) => String(p.year)))).sort(
        (a, b) => Number(b) - Number(a)
      )
    );
    const tabs = document.getElementById("pub-year-tabs");
    tabs.innerHTML = "";
    if (!years.includes(state.pubYear)) state.pubYear = "All";

    years.forEach((yr) => {
      tabs.appendChild(
        el("button", {
          type: "button",
          className: "filter-tab" + (state.pubYear === yr ? " active" : ""),
          text: yr,
          onClick: () => {
            state.pubYear = yr;
            Array.from(tabs.children).forEach((b) =>
              b.classList.toggle("active", b.textContent === yr)
            );
            renderPublications();
          }
        })
      );
    });
  }

  function renderPublications() {
    const list = document.getElementById("pub-list");
    list.innerHTML = "";

    const filtered = currentProfile.publications.filter((pub) => {
      const yearOk = state.pubYear === "All" || String(pub.year) === state.pubYear;
      const queryOk =
        !state.pubQuery ||
        pub.title.toLowerCase().includes(state.pubQuery) ||
        pub.doi.toLowerCase().includes(state.pubQuery) ||
        pub.indexing.toLowerCase().includes(state.pubQuery);
      return yearOk && queryOk;
    });

    document.getElementById("pub-count").textContent = String(filtered.length);

    if (filtered.length === 0) {
      list.appendChild(
        el("div", { className: "empty-state", text: "No publications match your filter." })
      );
      return;
    }

    filtered.forEach((pub, idx) => {
      const actions = [];
      if (pub.url) {
        actions.push(
          el("a", {
            href: pub.url,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "btn btn-outline btn-sm",
            text: pub.doi && pub.doi.startsWith("10.") ? "DOI: " + pub.doi : "Open Link"
          })
        );
      }
      actions.push(
        el("button", {
          type: "button",
          className: "btn btn-primary btn-sm",
          text: "Cite / BibTeX",
          onClick: () => openCitationModal(pub)
        })
      );

      list.appendChild(
        el("article", { className: "pub-item" }, [
          el("div", { className: "pub-top" }, [
            el("span", {
              style: "font-size:0.78rem;font-weight:700;color:var(--text-muted);",
              text: "Publication #" + (idx + 1)
            }),
            el("div", { className: "pub-badges" }, [
              el("span", { className: "pill pill-success", text: pub.indexing }),
              el("span", { className: "pill", text: String(pub.year) })
            ])
          ]),
          el("h3", { className: "pub-title", text: pub.title }),
          el("div", { className: "pub-actions" }, actions)
        ])
      );
    });
  }

  function openCitationModal(pub) {
    state.activeCitePub = pub;
    const authorName = currentProfile.personal.name;
    const ieee =
      authorName +
      ', "' +
      pub.title +
      '," ' +
      pub.year +
      (pub.doi && pub.doi.startsWith("10.")
        ? ", doi: " + pub.doi + "."
        : pub.url
        ? ", Available: " + pub.url
        : ".");

    const surname = authorName.split(/\s+/).slice(-1)[0].toLowerCase().replace(/[^a-z]/g, "");
    const key = (surname || "faculty") + pub.year + "p" + pub.id;
    const bibtex =
      "@article{" +
      key +
      ",\n" +
      "  author = {" + authorName + "},\n" +
      "  title  = {" + pub.title + "},\n" +
      "  year   = {" + pub.year + "},\n" +
      (pub.doi && pub.doi.startsWith("10.")
        ? "  doi    = {" + pub.doi + "}\n"
        : "  url    = {" + (pub.url || pub.doi) + "}\n") +
      "}";

    document.getElementById("cite-ieee").textContent = ieee;
    document.getElementById("cite-bibtex").textContent = bibtex;
    document.getElementById("citation-modal").classList.add("open");
  }

  function renderPatentsAndGuidance() {
    const patentList = document.getElementById("patent-list");
    patentList.innerHTML = "";
    document.getElementById("patent-count").textContent = String(currentProfile.patents.length);

    if (currentProfile.patents.length === 0) {
      patentList.appendChild(el("div", { className: "empty-state", text: "No patents listed." }));
    } else {
      currentProfile.patents.forEach((pat) => {
        patentList.appendChild(
          el("div", { className: "patent-card", style: "margin-bottom:12px;" }, [
            el("div", { className: "pub-badges" }, [
              el("span", { className: "pill pill-success", text: pat.status }),
              el("span", { className: "pill pill-accent", text: String(pat.year) })
            ]),
            el("h3", { className: "patent-title", text: pat.title }),
            el("div", { className: "patent-meta" }, [
              el("span", { text: "Application / Patent No.: " + pat.applicationNo }),
              el("span", { text: "Inventor(s): " + pat.inventors })
            ])
          ])
        );
      });
    }

    const ge = document.getElementById("guidance-experience");
    ge.innerHTML = "";
    const rows = [
      el("tr", null, [
        el("td", { text: "Teaching Experience" }),
        el("td", {
          text:
            currentProfile.experience.teaching.years +
            " Years, " +
            currentProfile.experience.teaching.months +
            " Months"
        })
      ]),
      el("tr", null, [
        el("td", { text: "Total Experience" }),
        el("td", {
          text:
            currentProfile.experience.total.years +
            " Years, " +
            currentProfile.experience.total.months +
            " Months"
        })
      ])
    ];

    currentProfile.guidance.forEach((g) => {
      rows.push(
        el("tr", null, [
          el("td", { text: "Research Guidance (" + g.category + ")" }),
          el("td", { text: g.completed + " Completed · " + g.ongoing + " Ongoing" })
        ])
      );
    });

    ge.appendChild(
      el("div", { className: "table-wrap" }, [
        el("table", null, [
          el("thead", null, [
            el("tr", null, [el("th", { text: "Category" }), el("th", { text: "Details / Count" })])
          ]),
          el("tbody", null, rows)
        ])
      ])
    );
  }

  function renderTeachingSection() {
    const chips = document.getElementById("subject-chips");
    chips.innerHTML = "";
    currentProfile.personal.subjectsSummary.forEach((subj) => {
      chips.appendChild(el("span", { className: "subject-chip", text: subj }));
    });

    const progs = ["All"].concat(
      Array.from(new Set(currentProfile.courses.map((c) => c.programme)))
    );
    const tabs = document.getElementById("course-prog-tabs");
    tabs.innerHTML = "";
    if (!progs.includes(state.courseProg)) state.courseProg = "All";

    progs.forEach((pr) => {
      tabs.appendChild(
        el("button", {
          type: "button",
          className: "filter-tab" + (state.courseProg === pr ? " active" : ""),
          text: pr,
          onClick: () => {
            state.courseProg = pr;
            Array.from(tabs.children).forEach((b) =>
              b.classList.toggle("active", b.textContent === pr)
            );
            renderCourses();
          }
        })
      );
    });
    renderCourses();
  }

  function renderCourses() {
    const tbody = document.getElementById("course-table-body");
    tbody.innerHTML = "";

    const filtered = currentProfile.courses.filter(
      (c) => state.courseProg === "All" || c.programme === state.courseProg
    );
    document.getElementById("course-count").textContent = String(filtered.length);

    filtered.forEach((c, idx) => {
      tbody.appendChild(
        el("tr", null, [
          el("td", { text: String(idx + 1) }),
          el("td", { style: "font-weight:600;", text: c.subject }),
          el("td", { text: c.semester }),
          el("td", { text: c.years })
        ])
      );
    });
  }

  function renderFdpYearTabs() {
    const years = ["All"].concat(
      Array.from(new Set(currentProfile.fdps.map((f) => String(f.year)))).sort(
        (a, b) => Number(b) - Number(a)
      )
    );
    const tabs = document.getElementById("fdp-year-tabs");
    tabs.innerHTML = "";
    if (!years.includes(state.fdpYear)) state.fdpYear = "All";

    years.forEach((yr) => {
      tabs.appendChild(
        el("button", {
          type: "button",
          className: "filter-tab" + (state.fdpYear === yr ? " active" : ""),
          text: yr,
          onClick: () => {
            state.fdpYear = yr;
            Array.from(tabs.children).forEach((b) =>
              b.classList.toggle("active", b.textContent === yr)
            );
            renderFdps();
          }
        })
      );
    });
  }

  function renderFdps() {
    const tbody = document.getElementById("fdp-table-body");
    tbody.innerHTML = "";

    const filtered = currentProfile.fdps.filter((f) => {
      const yearOk = state.fdpYear === "All" || String(f.year) === state.fdpYear;
      const queryOk =
        !state.fdpQuery ||
        f.programme.toLowerCase().includes(state.fdpQuery) ||
        f.organizer.toLowerCase().includes(state.fdpQuery);
      return yearOk && queryOk;
    });

    document.getElementById("fdp-count").textContent = String(filtered.length);

    if (filtered.length === 0) {
      tbody.appendChild(
        el("tr", null, [
          el("td", {
            colspan: "5",
            className: "empty-state",
            text: "No FDPs or certifications match your filter."
          })
        ])
      );
      return;
    }

    filtered.forEach((f, idx) => {
      tbody.appendChild(
        el("tr", null, [
          el("td", { text: String(idx + 1) }),
          el("td", { style: "font-weight:600;", text: f.programme }),
          el("td", { text: f.organizer }),
          el("td", { text: f.duration }),
          el("td", null, [el("span", { className: "pill", text: String(f.year) })])
        ])
      );
    });
  }

  function renderQualificationsAndSkills() {
    const timeline = document.getElementById("education-timeline");
    timeline.innerHTML = "";
    currentProfile.education.forEach((ed) => {
      const titleText =
        ed.specialization && ed.specialization !== "-"
          ? ed.degree + " (" + ed.specialization + ")"
          : ed.degree;
      timeline.appendChild(
        el("div", { className: "timeline-item" }, [
          el("div", { className: "timeline-year", text: ed.year }),
          el("div", { className: "timeline-title", text: titleText }),
          el("div", { className: "timeline-sub", text: ed.institution })
        ])
      );
    });

    const box = document.getElementById("skills-memberships");
    box.innerHTML = "";
    box.appendChild(
      el("h3", {
        style: "font-size:0.95rem;margin-bottom:10px;color:var(--text-muted);",
        text: "Professional Memberships"
      })
    );
    const memList = el("div", { className: "chip-cloud" });
    currentProfile.memberships.forEach((m) => {
      const label = [m.organization, m.type, m.year ? "(" + m.year + ")" : ""]
        .filter(Boolean)
        .join(" ");
      memList.appendChild(el("span", { className: "pill pill-accent", text: label }));
    });
    box.appendChild(memList);

    box.appendChild(
      el("h3", {
        style: "font-size:0.95rem;margin:14px 0 10px;color:var(--text-muted);",
        text: "Technical Skills & Software Expertise"
      })
    );
    const skillCloud = el("div", { className: "chip-cloud" });
    currentProfile.skills.forEach((sk) => {
      const label = sk.details ? sk.name + " · " + sk.details : sk.name;
      skillCloud.appendChild(el("span", { className: "subject-chip", text: label }));
    });
    box.appendChild(skillCloud);
  }

  function renderExtraSections() {
    const container = document.getElementById("additional-sections");
    container.innerHTML = "";
    const extras = currentProfile.extraSections || [];
    if (extras.length === 0) {
      container.style.display = "none";
      return;
    }

    container.style.display = "block";
    extras.forEach((sec) => {
      const card = el("div", { className: "card", style: "margin-bottom:20px;" }, [
        el("div", { className: "section-header" }, [
          el("h2", { className: "section-title" }, [
            sec.title,
            el("span", { className: "section-count", text: String(sec.rows.length) })
          ])
        ]),
        el("div", { className: "table-wrap" }, [
          el("table", null, [
            el("thead", null, [
              el("tr", null, sec.headers.map((h) => el("th", { text: h })))
            ]),
            el(
              "tbody",
              null,
              sec.rows.map((r) => el("tr", null, r.map((cell) => el("td", { text: cell }))))
            )
          ])
        ])
      ]);
      container.appendChild(card);
    });
  }

  function renderAll() {
    document.title = currentProfile.personal.name + " — Faculty Profile | GCET";
    renderInstitution();
    renderAvatar();
    renderHero();
    renderStats();
    renderPublicationYearTabs();
    renderPublications();
    renderPatentsAndGuidance();
    renderTeachingSection();
    renderFdpYearTabs();
    renderFdps();
    renderQualificationsAndSkills();
    renderExtraSections();
  }

  // ---------- Event Wiring ----------

  function setupStaticControls() {
    document.getElementById("pub-search").addEventListener("input", (e) => {
      state.pubQuery = e.target.value.trim().toLowerCase();
      renderPublications();
    });

    document.getElementById("fdp-search").addEventListener("input", (e) => {
      state.fdpQuery = e.target.value.trim().toLowerCase();
      renderFdps();
    });

    const modal = document.getElementById("citation-modal");
    document.getElementById("close-modal").addEventListener("click", () => {
      modal.classList.remove("open");
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        modal.classList.remove("open");
      }
    });
    document.getElementById("copy-ieee-btn").addEventListener("click", () => {
      copyText(document.getElementById("cite-ieee").textContent, "IEEE citation");
    });
    document.getElementById("copy-bibtex-btn").addEventListener("click", () => {
      copyText(document.getElementById("cite-bibtex").textContent, "BibTeX");
    });

    // Theme
    const themeBtn = document.getElementById("theme-toggle");
    if (localStorage.getItem("gcet_faculty_theme") === "dark") {
      document.body.classList.add("dark");
      themeBtn.textContent = "Light Mode";
    }
    themeBtn.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark");
      themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
      localStorage.setItem("gcet_faculty_theme", isDark ? "dark" : "light");
    });

    document.getElementById("print-btn").addEventListener("click", () => window.print());

    // Photo Upload
    const photoInput = document.getElementById("photo-upload");
    const photoReset = document.getElementById("photo-reset");

    photoInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          localStorage.setItem(PHOTO_STORAGE_KEY, String(reader.result));
        } catch (_) {}
        renderAvatar();
        showToast("Passport photo updated");
      };
      reader.readAsDataURL(file);
    });

    photoReset.addEventListener("click", () => {
      localStorage.removeItem(PHOTO_STORAGE_KEY);
      photoInput.value = "";
      renderAvatar();
      showToast("Photo reset to monogram");
    });

    // DOCX Upload & Reset
    const docxInput = document.getElementById("docx-upload");
    const docxReset = document.getElementById("docx-reset");

    docxInput.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const buffer = await file.arrayBuffer();
        const { profile, photoDataUrl } = await parseFacultyDocx(buffer);
        currentProfile = profile;
        try {
          localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(currentProfile));
          if (photoDataUrl) {
            localStorage.setItem(PHOTO_STORAGE_KEY, photoDataUrl);
          }
        } catch (_) {}
        docxReset.style.display = "inline-flex";
        renderAll();
        showToast("Profile updated from " + file.name);
      } catch (err) {
        showToast("Failed to read .docx: " + (err && err.message ? err.message : "Unknown error"));
      } finally {
        docxInput.value = "";
      }
    });

    docxReset.addEventListener("click", () => {
      localStorage.removeItem(PROFILE_STORAGE_KEY);
      currentProfile = cloneProfile(DEFAULT_PROFILE);
      docxReset.style.display = "none";
      renderAll();
      showToast("Reverted to default profile");
    });

    // Scroll spy
    const links = Array.from(document.querySelectorAll(".nav-link"));
    const sections = links
      .map((l) => document.querySelector(l.getAttribute("href")))
      .filter(Boolean);
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = "#" + entry.target.id;
              links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === id));
            }
          });
        },
        { rootMargin: "-25% 0px -65% 0px" }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  // Expose parser for verification/testing if needed
  window.GCETFacultyProfile = {
    parseFacultyDocx
  };

  document.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (saved) {
      try {
        currentProfile = JSON.parse(saved);
        document.getElementById("docx-reset").style.display = "inline-flex";
      } catch (_) {
        currentProfile = cloneProfile(DEFAULT_PROFILE);
      }
    }
    setupStaticControls();
    renderAll();
  });
})();

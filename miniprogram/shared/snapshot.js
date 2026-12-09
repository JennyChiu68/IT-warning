module.exports = {
  "checkedAt": "2026-12-09T07:27:01.282Z",
  "kevVersion": "2026.12.08",
  "items": [
    {
      "id": "SHAREPOINT-2026-12",
      "date": "2026-12-09",
      "publishedAt": "2026-12-08T16:00:00.000Z",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Microsoft SharePoint Server",
        "SharePoint Server"
      ],
      "level": "critical",
      "badge": "SharePoint",
      "aliases": [
        "CVE-2026-130196",
        "CVE-2026-136561",
        "CVE-2026-136562"
      ],
      "title": "微软 SharePoint Server 发布严重漏洞修复",
      "summary": "微软 12 月公告修复多项 SharePoint Server 远程代码执行漏洞，相关 CVSS 3.1 评分最高为 9.8。",
      "impact": "涉及微软公告列明的自建 SharePoint Server 版本和组件。",
      "fix": "按所用 SharePoint Server 版本安装微软列出的 12 月安全更新，并完成该版本要求的更新后配置步骤。",
      "sources": [
        {
          "name": "微软 12 月安全更新",
          "url": "https://www.microsoft.com/en-us/msrc/blog/2026/12/202612-security-update"
        },
        {
          "name": "微软 SharePoint 漏洞公告",
          "url": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-130196"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "VISIO-2026-12",
      "date": "2026-12-09",
      "publishedAt": "2026-12-08T16:00:00.000Z",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Microsoft Visio",
        "Microsoft Office"
      ],
      "level": "critical",
      "badge": "Visio",
      "aliases": [
        "CVE-2026-130095",
        "CVE-2026-130098",
        "CVE-2026-130134"
      ],
      "title": "微软 Visio 12 月更新修复严重漏洞",
      "summary": "微软 12 月安全更新包含多项 Visio 远程代码执行漏洞修复，相关 CVSS 3.1 评分最高为 9.8。",
      "impact": "影响微软安全更新指南列出的 Visio 版本。各 Office 和 Visio 分支使用不同更新包。",
      "fix": "从 Office 更新通道或企业补丁管理工具安装与 Visio 版本对应的更新。",
      "sources": [
        {
          "name": "微软 12 月安全更新",
          "url": "https://www.microsoft.com/en-us/msrc/blog/2026/12/202612-security-update"
        },
        {
          "name": "微软 Visio 漏洞公告",
          "url": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-130095"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "WIN-2026-12",
      "date": "2026-12-09",
      "publishedAt": "2026-12-08T16:00:00.000Z",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Windows",
        "Windows 11",
        "Windows 10",
        "Windows Server",
        "OpenSSH"
      ],
      "level": "critical",
      "badge": "Windows",
      "aliases": [
        "CVE-2026-122851",
        "CVE-2026-125570",
        "CVE-2026-132566",
        "CVE-2026-135352",
        "CVE-2026-135353",
        "CVE-2026-135312"
      ],
      "title": "Windows 12 月安全更新修复多项严重漏洞",
      "summary": "微软发布 Windows 12 月例行安全更新，修复 OpenSSH、Kerberos、QUIC 等组件中的严重漏洞。",
      "impact": "补丁范围包括部分 Windows 11、Windows 10 和 Windows Server 分支。单项漏洞仅影响微软公告列明的版本或已启用对应组件的设备。",
      "fix": "按设备版本安装 12 月累积安全更新。Windows 11 24H2、25H2、26H2 用户可核对 KB5135566，其他分支按微软对应更新记录安装。",
      "sources": [
        {
          "name": "微软 12 月安全更新",
          "url": "https://www.microsoft.com/en-us/msrc/blog/2026/12/202612-security-update"
        },
        {
          "name": "Windows 11 更新 KB5135566",
          "url": "https://support.microsoft.com/help/5135566"
        },
        {
          "name": "微软 OpenSSH 公告",
          "url": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125570"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-109113",
      "date": "2026-12-09",
      "kev": null,
      "category": "runtime",
      "kind": "vulnerability",
      "products": [
        "GitLab",
        "GitLab CE",
        "GitLab EE"
      ],
      "level": "high",
      "badge": "GitLab",
      "aliases": [
        "CVE-2026-137111",
        "CVE-2026-137112",
        "CVE-2026-1006",
        "CVE-2026-13349",
        "CVE-2026-100167",
        "CVE-2026-144707",
        "CVE-2026-92884",
        "CVE-2026-137740",
        "CVE-2026-141365",
        "CVE-2026-145260",
        "CVE-2026-141181",
        "CVE-2026-110942",
        "CVE-2026-135063",
        "CVE-2026-107339",
        "CVE-2026-146781",
        "CVE-2026-108294",
        "CVE-2026-102431",
        "CVE-2026-140331",
        "CVE-2026-18735",
        "CVE-2026-102494",
        "CVE-2026-137125",
        "CVE-2026-137811",
        "CVE-2026-108091",
        "CVE-2026-19227",
        "CVE-2026-104903",
        "CVE-2026-103689",
        "CVE-2026-144987",
        "CVE-2026-144986",
        "CVE-2026-139868"
      ],
      "title": "GitLab CE/EE 发布 12 月安全补丁",
      "summary": "GitLab 同一批公告修复多项权限校验及可用性问题，其中合并请求流水线权限漏洞评分为 8.5。",
      "impact": "影响使用相关功能的 GitLab CE/EE 自建实例。各漏洞的受影响范围有差别，修复分支以官方补丁公告为准。",
      "fix": "升级至所在分支的 19.6.3、19.5.10、19.4.12 或后续安全版本。",
      "sources": [
        {
          "name": "GitLab 安全补丁公告",
          "url": "https://docs.gitlab.com/ja-jp/releases/patches/patch-release-gitlab-19-6-3-released/"
        }
      ],
      "score": 8.5,
      "metric": "CVSS 3.1"
    },
    {
      "id": "APSB26-204",
      "date": "2026-12-08",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Adobe Acrobat",
        "Adobe Acrobat Reader",
        "Windows",
        "macOS"
      ],
      "level": "high",
      "badge": "Adobe",
      "aliases": [
        "CVE-2026-138017",
        "CVE-2026-140209",
        "CVE-2026-138022",
        "CVE-2026-140208",
        "CVE-2026-140203",
        "CVE-2026-140200",
        "CVE-2026-140198",
        "CVE-2026-140195",
        "CVE-2026-140185",
        "CVE-2026-140172",
        "CVE-2026-140169",
        "CVE-2026-140167",
        "CVE-2026-140158",
        "CVE-2026-140143",
        "CVE-2026-140140",
        "CVE-2026-140061",
        "CVE-2026-140215",
        "CVE-2026-140210",
        "CVE-2026-138020",
        "CVE-2026-138018",
        "CVE-2026-140192",
        "CVE-2026-140188",
        "CVE-2026-140178",
        "CVE-2026-140164",
        "CVE-2026-140161",
        "CVE-2026-140157",
        "CVE-2026-140154",
        "CVE-2026-140151",
        "CVE-2026-140149",
        "CVE-2026-140146",
        "CVE-2026-140141",
        "CVE-2026-140137",
        "CVE-2026-140213",
        "CVE-2026-140212",
        "CVE-2026-140214",
        "CVE-2026-140206"
      ],
      "title": "Adobe Acrobat 和 Reader 修复多项高危漏洞",
      "summary": "Adobe 发布 Acrobat 和 Reader 安全更新，修复可能导致代码执行等影响的多项高危漏洞。",
      "impact": "涉及 Windows 和 macOS 上的 Acrobat、Acrobat Reader Continuous 分支与公告列明的 Acrobat 2024 分支。",
      "fix": "Continuous 分支更新至 26.003.22210 或更新版本。Acrobat 2024 更新至 24.001.30529 或后续安全版本。",
      "sources": [
        {
          "name": "Adobe 安全公告",
          "url": "https://www.adobe.com/trust/security/products/acrobat/apsb26-204"
        }
      ],
      "score": 8.6,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CHROME-STABLE-2026-12-08",
      "date": "2026-12-08",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Chrome",
        "Chromium",
        "Windows",
        "macOS",
        "Linux",
        "Android"
      ],
      "level": "critical",
      "badge": "Chrome",
      "aliases": [
        "CVE-2026-147933",
        "CVE-2026-148045",
        "CVE-2026-147989",
        "CVE-2026-147913",
        "CVE-2026-147937",
        "CVE-2026-147970"
      ],
      "title": "Chrome 159 稳定版修复多项严重漏洞",
      "summary": "Google 推送 Chrome 159 安全更新，公告列有多项严重漏洞，涉及桌面版和相应的 Android 版。",
      "impact": "影响 Windows、macOS、Linux 和 Android 上的受影响 Chrome 稳定版。Android 系统安全补丁单独发布。",
      "fix": "在电脑的 Chrome「关于 Chrome」中检查更新并重启。Windows 与 macOS 更新到 159.0.8154.58/.59，Linux 和 Android 更新到 159.0.8154.58 或后续对应稳定版。",
      "sources": [
        {
          "name": "Chrome 桌面安全更新",
          "url": "https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01009249016.html"
        },
        {
          "name": "Chrome Android 更新",
          "url": "https://chromereleases.googleblog.com/2026/12/chrome-for-android-update_01806572868.html"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-120166",
      "date": "2026-12-08",
      "kev": null,
      "category": "runtime",
      "kind": "vulnerability",
      "products": [
        "SAP Cloud SDK",
        "Node.js",
        "JavaScript",
        "OpenAPI Generator"
      ],
      "level": "critical",
      "badge": "SAP",
      "aliases": [],
      "title": "SAP Cloud SDK JavaScript 生成器严重漏洞",
      "summary": "SAP 披露 Cloud SDK for JavaScript 的 OpenAPI 生成器存在严重代码注入漏洞，评分 9.6。",
      "impact": "影响生成器 1.41.0 起至 4.9.2 之前版本。",
      "fix": "将生成器升级到 4.9.2 或更新版本，核查依赖锁定文件和构建所用版本。",
      "sources": [
        {
          "name": "SAP 12 月补丁日公告",
          "url": "https://support.sap.com/en/my-support/knowledge-base/security-notes-news/december-2026.html"
        },
        {
          "name": "项目安全公告",
          "url": "https://github.com/SAP/cloud-sdk-js/security/advisories/GHSA-8h93-fq5g-cghx"
        }
      ],
      "score": 9.6,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-120172",
      "date": "2026-12-08",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "SAP HANA"
      ],
      "level": "critical",
      "badge": "SAP",
      "aliases": [],
      "title": "SAP HANA 网络协议组件严重漏洞",
      "summary": "SAP 在 12 月补丁日发布 HANA 安全修复，厂商评分为 9.1。",
      "impact": "涉及 SAP Security Note 3804938 列出的 HANA HDB 2.00 构建。",
      "fix": "按 SAP Security Note 3804938 核对受影响构建并安装对应安全修复。",
      "sources": [
        {
          "name": "SAP 12 月补丁日公告",
          "url": "https://support.sap.com/en/my-support/knowledge-base/security-notes-news/december-2026.html"
        },
        {
          "name": "SAP 修复说明",
          "url": "https://me.sap.com/notes/3804938"
        }
      ],
      "score": 9.1,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-126124",
      "date": "2026-12-08",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Ivanti Neurons for ITSM",
        "Ivanti ITSM"
      ],
      "level": "critical",
      "badge": "Ivanti",
      "aliases": [
        "CVE-2026-126125",
        "CVE-2026-126126",
        "CVE-2026-126127"
      ],
      "title": "Ivanti Neurons for ITSM 发布严重漏洞修复",
      "summary": "Ivanti 通报 ITSM 存在最高 10.0 分的严重漏洞，并提供自建部署安全补丁。",
      "impact": "涉及采用受影响构建的 2025.3、2025.4、2026.1 和 2026.2 自建分支。厂商通报云服务已更新。",
      "fix": "自建用户按所用分支安装 Ivanti 对应安全补丁。使用托管服务时核对厂商的更新通知。",
      "sources": [
        {
          "name": "Ivanti 安全公告",
          "url": "https://hub.ivanti.com/s/article/Security-Advisory-Ivanti-ITSM-Multiple-CVEs"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-126124"
        }
      ],
      "score": 10,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-141275",
      "date": "2026-12-08",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Ivanti Virtual Traffic Manager",
        "Ivanti vTM"
      ],
      "level": "critical",
      "badge": "Ivanti",
      "aliases": [
        "CVE-2026-142393"
      ],
      "title": "Ivanti Virtual Traffic Manager 严重认证漏洞",
      "summary": "Ivanti 修复虚拟流量管理器的严重认证漏洞，评分 9.8。官方公告还列出同批的另一项风险。",
      "impact": "影响尚未安装本次修复的 Virtual Traffic Manager，管理界面开放的部署应优先检查。",
      "fix": "升级至 Ivanti 发布的 22.9R7 或对应的更新修复版，复核管理接口的访问控制。",
      "sources": [
        {
          "name": "Ivanti 安全公告",
          "url": "https://hub.ivanti.com/s/article/Security-Advisory-Ivanti-Virtual-Traffic-Manager-CVE-2026-141275-CVE-2026-142393"
        },
        {
          "name": "加拿大网络安全中心通报",
          "url": "https://www.cyber.gc.ca/en/alerts-advisories/ivanti-security-advisory-av26-1242"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "MOZILLA-2026-12-08",
      "date": "2026-12-08",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Firefox",
        "Firefox ESR",
        "Thunderbird"
      ],
      "level": "high",
      "badge": "Mozilla",
      "aliases": [
        "CVE-2026-147061",
        "CVE-2026-147062",
        "CVE-2026-147025",
        "CVE-2026-147063",
        "CVE-2026-147026",
        "CVE-2026-147064",
        "CVE-2026-147065",
        "CVE-2026-147027",
        "CVE-2026-147028",
        "CVE-2026-147029",
        "CVE-2026-147030",
        "CVE-2026-147066",
        "CVE-2026-147031",
        "CVE-2026-147032",
        "CVE-2026-147067",
        "CVE-2026-147033",
        "CVE-2026-147034",
        "CVE-2026-147035",
        "CVE-2026-147068",
        "CVE-2026-147036",
        "CVE-2026-147037",
        "CVE-2026-147069",
        "CVE-2026-147038",
        "CVE-2026-147039",
        "CVE-2026-147040",
        "CVE-2026-147041",
        "CVE-2026-147042",
        "CVE-2026-147043",
        "CVE-2026-147044",
        "CVE-2026-147070",
        "CVE-2026-147071",
        "CVE-2026-147045",
        "CVE-2026-147072",
        "CVE-2026-147073",
        "CVE-2026-147046",
        "CVE-2026-147047",
        "CVE-2026-147074",
        "CVE-2026-147048",
        "CVE-2026-147049",
        "CVE-2026-147075",
        "CVE-2026-147076",
        "CVE-2026-147050",
        "CVE-2026-147051",
        "CVE-2026-147052",
        "CVE-2026-147077",
        "CVE-2026-147053",
        "CVE-2026-147054",
        "CVE-2026-147078",
        "CVE-2026-147055",
        "CVE-2026-147079",
        "CVE-2026-147080",
        "CVE-2026-147056",
        "CVE-2026-147057",
        "CVE-2026-147058",
        "CVE-2026-147081",
        "CVE-2026-147082",
        "CVE-2026-147083",
        "CVE-2026-147084",
        "CVE-2026-147059",
        "CVE-2026-147085",
        "CVE-2026-147086",
        "CVE-2026-147139",
        "CVE-2026-147140",
        "CVE-2026-147141"
      ],
      "title": "Firefox 和 Thunderbird 发布一批高危漏洞修复",
      "summary": "Mozilla 同批更新修复多项高危问题。这里合并展示涉及 Firefox、Firefox ESR 和 Thunderbird 的公告。",
      "impact": "涉及未安装本批安全更新的 Firefox、Firefox ESR 和 Thunderbird。各漏洞影响的产品和分支以对应公告为准。",
      "fix": "升级到 Firefox 162、Firefox ESR 153.9 或对应维护分支的最新修复版。Thunderbird 升级到 162 或维护分支 153.9 及以上。",
      "sources": [
        {
          "name": "Firefox 162 安全公告",
          "url": "https://www.mozilla.org/en-US/security/advisories/mfsa2026-136/"
        },
        {
          "name": "Firefox ESR 153.9 安全公告",
          "url": "https://www.mozilla.org/en-US/security/advisories/mfsa2026-138/"
        },
        {
          "name": "Thunderbird 162 安全公告",
          "url": "https://www.mozilla.org/en-US/security/advisories/mfsa2026-140/"
        },
        {
          "name": "Mozilla 安全公告索引",
          "url": "https://www.mozilla.org/en-US/security/advisories/"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-145693",
      "date": "2026-12-07",
      "publishedAt": "2026-12-06T16:00:00.000Z",
      "kev": "2026-12-07",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Microsoft Exchange Server",
        "Outlook on the web"
      ],
      "level": "critical",
      "badge": "Exchange",
      "aliases": [],
      "title": "微软 Exchange Server 严重漏洞已遭利用",
      "summary": "微软确认自建 Exchange Server 的 Outlook 网页端存在严重漏洞，已被实际利用。CISA 于 12 月 7 日列入已知遭利用目录。",
      "impact": "影响自建 Exchange Server Subscription Edition 的 Outlook 网页端。微软说明 Exchange Online 不受这项漏洞影响。",
      "fix": "按微软指引启用并核验紧急缓解措施。12 月例行安全更新未包含本漏洞的永久修复，部署后仍需保留已生效的缓解措施。",
      "sources": [
        {
          "name": "微软安全更新指南",
          "url": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145693"
        },
        {
          "name": "微软 Exchange 缓解公告",
          "url": "https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588"
        },
        {
          "name": "微软 12 月 Exchange 更新",
          "url": "https://techcommunity.microsoft.com/blog/exchange/released-december-2026-exchange-server-security-updates/4579442"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 9.3,
      "metric": "CVSS 3.1"
    },
    {
      "id": "ANDROID-2026-12",
      "date": "2026-12-07",
      "kev": null,
      "category": "mobile",
      "kind": "vulnerability",
      "products": [
        "Android",
        "AOSP"
      ],
      "level": "critical",
      "badge": "Android",
      "aliases": [
        "CVE-2026-55268",
        "CVE-2026-58820",
        "CVE-2026-59062",
        "CVE-2026-58860",
        "CVE-2026-59054",
        "CVE-2026-59034",
        "CVE-2026-59056",
        "CVE-2026-59050",
        "CVE-2026-59063",
        "CVE-2026-59055",
        "CVE-2026-104156",
        "CVE-2026-59061",
        "CVE-2026-55260",
        "CVE-2026-55281",
        "CVE-2026-55284",
        "CVE-2026-58872",
        "CVE-2026-59049",
        "CVE-2026-59051"
      ],
      "title": "Android 12 月安全补丁修复系统严重漏洞",
      "summary": "Android 官方公告列出多项严重漏洞，涉及框架与系统组件。手机品牌和机型的推送时间可能不同。",
      "impact": "涉及公告列明的 Android 15、16、17 等分支及相关组件，具体受影响范围因设备而异。",
      "fix": "在设备系统更新中安装厂商提供的 2026-12-05 或更新的安全补丁，并核对关于手机页显示的补丁级别。",
      "sources": [
        {
          "name": "Android 官方安全公告",
          "url": "https://source.android.com/docs/security/bulletin/2026/2026-12-01"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-125690",
      "date": "2026-12-07",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "TeamViewer",
        "TeamViewer Host",
        "TeamViewer QuickSupport"
      ],
      "level": "critical",
      "badge": "TeamViewer",
      "aliases": [],
      "title": "TeamViewer 客户端严重漏洞获修复",
      "summary": "TeamViewer 发布客户端严重漏洞公告，厂商 CVSS 3.1 评分为 10.0。",
      "impact": "影响未安装修复更新的 TeamViewer Full Client、Host、QuickSupport、Portable 等产品。不同平台和变体受影响版本以公告为准。",
      "fix": "主流客户端升级至至少 15.84.7。手机及其他分支应从官方渠道安装适用的修复版本，并对照厂商分平台版本表。",
      "sources": [
        {
          "name": "TeamViewer 安全公告",
          "url": "https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/"
        },
        {
          "name": "荷兰 NCSC 通报",
          "url": "https://advisories.ncsc.nl/2026/ncsc-2026-0535.html"
        }
      ],
      "score": 10,
      "metric": "CVSS 3.1"
    },
    {
      "id": "HCSEC-2026-64",
      "date": "2026-12-07",
      "kev": null,
      "category": "incident",
      "kind": "incident",
      "products": [
        "HashiCorp",
        "Terraform",
        "Vault"
      ],
      "level": "high",
      "badge": "HashiCorp",
      "aliases": [],
      "title": "HashiCorp 通报软件构建系统安全事件",
      "summary": "HashiCorp 公告确认持续集成系统出现未授权活动。12 月 8 日公告更新称，已核验范围内未发现未授权的成功签名活动，且 Vault 已核验的发布文件无完整性异常。",
      "impact": "涉及 HashiCorp 软件发布、构建和验证流程的调查。厂商仍在确认整体范围。",
      "fix": "按厂商当前通知暂停自动升级，固定 Terraform 及相关提供程序版本。通过官方渠道核验待部署软件的签名、校验值与后续公告。",
      "sources": [
        {
          "name": "HashiCorp 官方事件公告",
          "url": "https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "KUBIO-2026-12-06",
      "date": "2026-12-06",
      "kev": null,
      "category": "incident",
      "kind": "incident",
      "products": [
        "WordPress",
        "Kubio AI Page Builder",
        "ExtendThemes",
        "Colibri Page Builder"
      ],
      "level": "high",
      "badge": "Kubio",
      "aliases": [],
      "title": "WordPress 插件 Kubio 供应链安全事件",
      "summary": "Wordfence 确认 Kubio 的远程通知被用于攻击。WordPress.org 已暂停提供 Kubio 和同一供应商另外七款插件的下载。",
      "impact": "已确认利用涉及 Kubio 2.9.5。2.9.5 及较早版本和公告所列同供应商插件均需排查。现有证据仅确认 Kubio 被用于本次攻击。",
      "fix": "在获取可信修复前暂停受影响插件。核查 WordPress 管理员账户及近期新增的插件和文件。Kubio 目录已列出 2.9.5.1 的修复说明，开放下载后从官方渠道更新。",
      "sources": [
        {
          "name": "WordPress.org 插件公告",
          "url": "https://wordpress.org/plugins/kubio/"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-142640",
      "date": "2026-12-05",
      "publishedAt": "2026-12-04T21:13:01.000Z",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "WordPress",
        "FireBox"
      ],
      "level": "critical",
      "badge": "FireBox",
      "aliases": [],
      "title": "WordPress 插件 FireBox 严重权限漏洞",
      "summary": "FireBox 插件存在权限校验缺陷，可能导致现有的站点管理员账户被接管。",
      "impact": "影响 FireBox 3.1.17 及更早版本。启用了 WordPress 核心搜索区块的站点尤其需要优先处理。",
      "fix": "升级至 3.1.18 或更新安全版本。暂不能升级时停用受影响插件，并核查管理员账户与近期权限变更。",
      "sources": [
        {
          "name": "Patchstack 安全通告",
          "url": "https://patchstack.com/database/wordpress/plugin/firebox/vulnerability/wordpress-firebox-woocommerce-popup-builder-exit-intent-popup-email-optin-cart-abandonment-plugin-3-1-17-unauthenticated-privilege-escalation-vulnerability"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "OPENEMR-2026-12-04",
      "date": "2026-12-04",
      "kev": null,
      "category": "incident",
      "kind": "incident",
      "products": [
        "OpenEMR"
      ],
      "level": "high",
      "badge": "OpenEMR",
      "aliases": [
        "CVE-2026-124469",
        "CVE-2026-124450",
        "CVE-2026-124490",
        "CVE-2026-124446",
        "CVE-2026-24849",
        "CVE-2026-126443",
        "CVE-2026-32238",
        "CVE-2026-124488"
      ],
      "title": "OpenEMR 多项旧漏洞出现集中利用活动",
      "summary": "VulnCheck 于 12 月 4 日披露利用观测，涉及采集到的八项 OpenEMR 漏洞。风险包括未授权访问、数据泄露以及服务器被控制。",
      "impact": "涉及运行受影响 OpenEMR 版本的公开部署。多个问题在 8.3.0 前的版本存在，部分问题的修复版本为 8.5.0。",
      "fix": "升级到 8.5.0 或更新的受支持安全版本，检查系统与应用日志、公开接口和异常文件。按组织既有流程处置可能的数据暴露。",
      "sources": [
        {
          "name": "OpenEMR 项目发布",
          "url": "https://www.open-emr.org/releases/"
        },
        {
          "name": "OpenEMR 项目安全公告",
          "url": "https://github.com/openemr/openemr/security/advisories/GHSA-79g8-hm7q-xrh4"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-141056",
      "date": "2026-12-03",
      "publishedAt": "2026-12-03T15:39:44.000Z",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "WordPress",
        "Quiz And Survey Master"
      ],
      "level": "critical",
      "badge": "QSM",
      "aliases": [],
      "title": "WordPress 问卷插件 QSM 严重漏洞",
      "summary": "Quiz And Survey Master 插件处理外部数据时存在 PHP 对象注入风险。",
      "impact": "涉及安装 Quiz And Survey Master 11.3.3 之前版本的 WordPress 站点。",
      "fix": "升级到 Quiz And Survey Master 11.3.3 或更新安全版本。暂不能升级时停用受影响插件。",
      "sources": [
        {
          "name": "Patchstack 安全通告",
          "url": "https://patchstack.com/database/wordpress/plugin/quiz-master-next/vulnerability/wordpress-quiz-and-survey-master-plugin-11-3-3-php-object-injection-vulnerability"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-87887",
      "date": "2026-12-03",
      "publishedAt": "2026-12-03T14:18:45.408Z",
      "kev": "2026-12-03",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Acronis Backup",
        "cPanel & WHM",
        "Plesk"
      ],
      "level": "high",
      "badge": "Acronis",
      "aliases": [],
      "title": "Acronis Backup 扩展高危漏洞已遭利用",
      "summary": "Acronis Backup 的托管面板插件与扩展存在授权问题，可能泄露敏感信息。CISA 于 12 月 3 日将其列入已知遭利用目录。",
      "impact": "涉及 Linux 上 cPanel & WHM 插件中早于 1.9.3.1031 的构建及 1.9.4 系列至 1.9.4.1022，也涉及 Plesk 扩展 1.8.12.659 之前的构建。",
      "fix": "cPanel & WHM 部署按厂商指引使用已修复的 1.9.3.1031 构建，受影响的 1.9.4 需按公告回退至已修复分支。Plesk 扩展更新到 1.8.12.659 或更新安全版本。",
      "sources": [
        {
          "name": "Acronis 官方安全公告",
          "url": "https://security-advisory.acronis.com/advisories/SEC-12645"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-87887"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 7.5,
      "metric": "CVSS 3.0"
    },
    {
      "id": "CVE-2026-80325",
      "date": "2026-12-02",
      "publishedAt": "2026-12-01T17:00:00.000Z",
      "kev": "2026-12-04",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Ping Identity PingIDM",
        "PingIDM"
      ],
      "level": "critical",
      "badge": "PingIDM",
      "aliases": [
        "CVE-2026-80326"
      ],
      "title": "PingIDM 两项严重权限漏洞已遭利用",
      "summary": "PingIDM 的策略和托管对象模块存在权限漏洞，低权限账户可能取得超出预期的权限。两项漏洞均于 12 月 4 日列入 CISA 已知遭利用目录。",
      "impact": "涉及 PingIDM 8.1.0–8.1.1、8.0.0–8.0.2、7.5.0–7.5.3 与厂商公告所列较早分支。两项漏洞的具体影响范围有差异。",
      "fix": "按厂商说明升级到适用分支的安全版本，如 8.1.2、8.0.3 或 7.5.4，并完成公告要求的配置调整。对早期分支和可从外部访问的部署优先排查。",
      "sources": [
        {
          "name": "Ping Identity 官方安全公告",
          "url": "https://support.pingidentity.com/s/article/PingIDM-SECADV202607"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-80325"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-80326"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 9.3,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-136858",
      "date": "2026-12-02",
      "kev": null,
      "category": "runtime",
      "kind": "vulnerability",
      "products": [
        "JetBrains TeamCity",
        "TeamCity On-Premises"
      ],
      "level": "critical",
      "badge": "TeamCity",
      "aliases": [],
      "title": "JetBrains TeamCity 自建版严重漏洞",
      "summary": "JetBrains 发布 TeamCity 自建版认证相关严重漏洞修复，CVSS 3.1 评分 9.1。",
      "impact": "影响未使用修复版本的 TeamCity On-Premises。具体适用版本与补丁状态可在厂商公告核对。",
      "fix": "按当前分支升级到 2026.1.7、2026.2.3、2026.3 或后续修复版本，确认厂商自动补丁已正确安装。",
      "sources": [
        {
          "name": "JetBrains TeamCity 公告",
          "url": "https://blog.jetbrains.com/teamcity/2026/12/cve-2026-136858/"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-136858"
        }
      ],
      "score": 9.1,
      "metric": "CVSS 3.1"
    },
    {
      "id": "MISA-2026-0015",
      "date": "2026-12-02",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Mitel MiCollab",
        "Mitel MiVoice Business SVI"
      ],
      "level": "critical",
      "badge": "Mitel",
      "aliases": [],
      "title": "Mitel MiCollab 与 MiVoice SVI 新漏洞已遭利用",
      "summary": "Mitel 12 月 2 日发布独立安全公告，确认 MiCollab 和 MiVoice Business SVI 的漏洞正在被利用，并提供临时加固措施。",
      "impact": "涉及 MiCollab 10.3（10.3.0.18）及更早受支持版本，以及 MiVoice Business SVI R2.1.0.9-2 及更早受支持版本。",
      "fix": "按 Mitel 知识库 KB000129466 选择适用的加固措施，优先限制受影响服务的外部访问。加固可能影响部分功能，应按部署情况安排。厂商安全补丁仍在开发。",
      "sources": [
        {
          "name": "Mitel 官方安全公告",
          "url": "https://www.mitel.com/support/security-advisories/mitel-product-security-advisory-misa-2026-0015"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CHROME-EXT-2026-12-01",
      "date": "2026-12-01",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Chrome",
        "Chrome Extended Stable",
        "Windows",
        "macOS"
      ],
      "level": "critical",
      "badge": "Chrome",
      "aliases": [
        "CVE-2026-121229",
        "CVE-2026-141687",
        "CVE-2026-141690",
        "CVE-2026-141711",
        "CVE-2026-141722",
        "CVE-2026-141728",
        "CVE-2026-141751",
        "CVE-2026-141764",
        "CVE-2026-141839",
        "CVE-2026-141840",
        "CVE-2026-141847",
        "CVE-2026-141857",
        "CVE-2026-141877",
        "CVE-2026-141896",
        "CVE-2026-141903"
      ],
      "title": "Chrome 扩展稳定版修复多项严重漏洞",
      "summary": "Google 为企业扩展稳定版发布 156.0.8078.129，公告列出 151 项安全修复，其中 15 项标记为严重。",
      "impact": "适用于使用 Chrome 扩展稳定版的 Windows 和 macOS 设备。常规稳定版及移动端有各自的发布渠道。",
      "fix": "企业管理员按扩展稳定通道推送 156.0.8078.129 或更新安全版本。用户安装更新后重启浏览器并确认版本。",
      "sources": [
        {
          "name": "Google Chrome 官方发布",
          "url": "https://chromereleases.googleblog.com/2026/12/extended-stable-update-for-desktop.html?hl=de"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CHROME-STABLE-2026-12-01",
      "date": "2026-12-01",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Chrome",
        "Windows",
        "macOS",
        "Linux",
        "Android"
      ],
      "level": "high",
      "badge": "Chrome",
      "aliases": [
        "CVE-2026-141866",
        "CVE-2026-141705"
      ],
      "title": "Chrome 稳定版修复多项高危漏洞",
      "summary": "Google 发布 Chrome 158 稳定通道安全更新，包含 V8 等组件的高危修复，桌面和 Android 分批推送。",
      "impact": "涉及 Chrome 稳定版的 Windows、macOS、Linux 和 Android 安装。",
      "fix": "Windows 与 macOS 更新到 158.0.8127.107 或 .108，Linux 与 Android 更新到 158.0.8127.107，或安装相应通道的更新安全版本。更新后重启浏览器。",
      "sources": [
        {
          "name": "Google Chrome 官方发布",
          "url": "https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop.html?hl=ru"
        },
        {
          "name": "Google Chrome 官方发布",
          "url": "https://chromereleases.googleblog.com/2026/12/chrome-for-android-update.html?hl=nl"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-125615",
      "date": "2026-12-01",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Movable Type"
      ],
      "level": "critical",
      "badge": "Movable Type",
      "aliases": [],
      "title": "Movable Type 安装组件严重漏洞",
      "summary": "Six Apart 披露 Movable Type 安装组件存在远程执行命令风险，并发布安全更新。JPCERT/CC 已发布处置提醒。",
      "impact": "涉及 3.3 起的未修复自建版本，包括已停止支持的版本。暴露安装组件的站点应优先核查，厂商托管云已在 12 月 1 日更新。",
      "fix": "按产品分支升级至 9.3.2、9.0.12、8.8.8 或更新安全版本。按厂商指引停用不再需要的安装程序，并检查系统日志。",
      "sources": [
        {
          "name": "Six Apart 官方版本公告",
          "url": "https://movabletype.org/news/2026/12/mt-932-released.html"
        },
        {
          "name": "JPCERT/CC 安全警报",
          "url": "https://www.jpcert.or.jp/english/at/2026/at260036.html"
        }
      ],
      "score": 9.3,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-139281",
      "date": "2026-11-30",
      "publishedAt": "2026-11-30T13:33:18.180Z",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Linux",
        "Linux 内核",
        "Netfilter"
      ],
      "level": "critical",
      "badge": "Linux",
      "aliases": [],
      "title": "Linux Netfilter IPv6 防火墙绕过严重漏洞",
      "summary": "Linux 内核的 IPv6 连接跟踪可能出现错误的流量判定，导致依赖连接跟踪的防火墙规则被绕过。",
      "impact": "重点核查启用了 IPv6 并使用 Netfilter 连接跟踪的网关、宿主机和服务器。发行版可能已回移补丁，版本状态以发行版公告为准。",
      "fix": "安装所用发行版提供的安全内核并重启。自维护上游内核时，按分支核对 5.10.275、5.15.226、6.1.193、6.6.163、6.12.119、6.18.65、7.3.6 或更新安全版本。",
      "sources": [
        {
          "name": "Red Hat 安全公告",
          "url": "https://access.redhat.com/security/cve/cve-2026-139281"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-139281"
        }
      ],
      "score": 9.1,
      "metric": "CVSS 3.1"
    },
    {
      "id": "GHSA-5X85-G4VC-GQ53",
      "date": "2026-11-29",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Cacti"
      ],
      "level": "high",
      "badge": "Cacti",
      "aliases": [],
      "title": "Cacti 通报高危 SQL 注入漏洞",
      "summary": "Cacti 项目的安全公告披露，受影响版本中的普通账户可能取得管理员权限。",
      "impact": "涉及 Cacti 1.2.31 及更早版本；低权限账户可触发风险。",
      "fix": "项目已在维护分支提供补丁。现有 1.2.31 部署可按项目公告安排维护窗口并安装对应补丁，待包含修复的正式版本发布后升级。暂不能修补时，停用访客访问并将管理界面限制在受信网络。",
      "sources": [
        {
          "name": "Cacti 项目安全公告",
          "url": "https://github.com/Cacti/cacti/security/advisories/GHSA-5x85-g4vc-gq53"
        },
        {
          "name": "Cacti 正式版本发布",
          "url": "https://github.com/Cacti/cacti/releases"
        }
      ],
      "score": 8.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-136716",
      "date": "2026-11-26",
      "publishedAt": "2026-11-25T17:04:39.000Z",
      "kev": "2026-11-27",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Drupal",
        "Drupal Core"
      ],
      "level": "critical",
      "badge": "Drupal",
      "aliases": [],
      "title": "Drupal 安装程序严重漏洞已遭利用",
      "summary": "Drupal 披露安装程序存在访问绕过风险，并确认已遭利用。该问题是 11 月前一轮 Drupal 安全更新的补充。",
      "impact": "涉及 10.6.23 之前的 Drupal 10、11.0.0 至 11.3.23 之前的版本，以及 11.4.0 至 11.4.14 之前的版本。安装程序可被远程访问且处于特定安装状态的站点存在接管风险。",
      "fix": "按分支升级至 10.6.23、11.3.23、11.4.14 或更新安全版本，再运行 Drupal 数据库更新。限制安装程序访问，并检查站点日志和管理员账户是否存在异常。",
      "sources": [
        {
          "name": "Drupal 项目安全公告",
          "url": "https://www.drupal.org/sa-core-2026-019"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-136716"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-112732",
      "date": "2026-11-25",
      "publishedAt": "2026-11-24T20:11:58.472Z",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Microsoft Visio",
        "Microsoft Office"
      ],
      "level": "critical",
      "badge": "Visio",
      "aliases": [],
      "title": "微软补充披露 Visio 严重漏洞",
      "summary": "微软披露 Visio 远程代码执行风险，CVSS 3.1 评分 9.8。CVE 记录已列出相应安全修复。",
      "impact": "涉及 Microsoft 365 企业应用版，以及 Microsoft Office LTSC 2021、2024 中的受影响 Visio 安装。",
      "fix": "检查并安装所属通道的最新 Office 安全更新。LTSC 2021 核对 16.0.14334.21048 或更高版本，LTSC 2024 核对 16.0.17932.21140 或更高版本。Microsoft 365 企业应用版按所在更新通道核对官方说明。",
      "sources": [
        {
          "name": "微软安全更新指南",
          "url": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-112732"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-112732"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-109484",
      "date": "2026-11-25",
      "publishedAt": "2026-11-24T17:46:10.766Z",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Azure App Service for Linux"
      ],
      "level": "critical",
      "badge": "Azure",
      "aliases": [],
      "title": "微软通报 Azure Linux 应用服务严重漏洞",
      "summary": "微软公开披露一项 CVSS 3.1 为 10.0 的权限提升漏洞，并确认已在托管服务中完成缓解。",
      "impact": "涉及 Microsoft Azure App Service for Linux 托管平台。",
      "fix": "微软表示该服务的用户无需采取补丁操作。管理员可查阅 Azure 服务运行状况中与自身资源相关的通知。",
      "sources": [
        {
          "name": "微软安全更新指南",
          "url": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-109484"
        },
        {
          "name": "微软 11 月 CVRF",
          "url": "https://api.msrc.microsoft.com/cvrf/v3.0/cvrf/2026-Nov"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-109484"
        }
      ],
      "score": 10,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-114203",
      "date": "2026-11-24",
      "publishedAt": "2026-11-24T02:00:15.633Z",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "ASUS GPU Tweak III"
      ],
      "level": "critical",
      "badge": "ASUS",
      "aliases": [],
      "title": "ASUS GPU Tweak III 发布严重漏洞修复",
      "summary": "ASUS 已发布安全更新，CVE 发布方给出的 CVSS 4.0 评分为 9.3。",
      "impact": "影响 ASUS GPU Tweak III 1.6.9.4 至 2.2.1.1，存在远程执行代码的风险。",
      "fix": "使用该工具的用户应从 ASUS 支持渠道安装最新安全版本，并确认已退出受影响的版本范围。",
      "sources": [
        {
          "name": "ASUS 安全公告",
          "url": "https://www.asus.com/security-advisory/"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-114203"
        }
      ],
      "score": 9.3,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-134401",
      "date": "2026-11-24",
      "publishedAt": "2026-11-23T20:52:51.321Z",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Chrome"
      ],
      "level": "critical",
      "badge": "Chrome",
      "aliases": [],
      "title": "Chrome 发布严重漏洞修复",
      "summary": "Google 将该浏览器漏洞评为严重，桌面和 Android 浏览器均已开始分批推送修复。",
      "impact": "涉及 Windows、macOS、Linux 桌面版 Chrome，以及 Android 上的 Chrome 浏览器。旧版浏览器存在执行不受信任代码的风险。",
      "fix": "在桌面版的「关于 Google Chrome」检查更新并重启。Windows 和 macOS 稳定版修复于 158.0.8127.88/.89，Linux 为 158.0.8127.88。Windows 和 macOS 扩展稳定版修复于 156.0.8078.114。Android 请通过应用商店更新至 158.0.8127.92 或更新版本。",
      "sources": [
        {
          "name": "Chrome 桌面稳定版公告",
          "url": "https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_01734282054.html"
        },
        {
          "name": "Chrome 扩展稳定版公告",
          "url": "https://chromereleases.googleblog.com/2026/11/extended-stable-update-for-desktop_01590513949.html"
        },
        {
          "name": "Chrome Android 公告",
          "url": "https://chromereleases.googleblog.com/2026/11/chrome-for-android-update_0411169060.html"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-134401"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "MOZILLA-2026-11-24",
      "date": "2026-11-24",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Firefox",
        "Thunderbird"
      ],
      "level": "high",
      "badge": "Mozilla",
      "aliases": [
        "CVE-2026-135500",
        "CVE-2026-135501",
        "CVE-2026-135502",
        "CVE-2026-135503",
        "CVE-2026-135504",
        "CVE-2026-135505",
        "CVE-2026-135506",
        "CVE-2026-135507",
        "CVE-2026-135508",
        "CVE-2026-135509",
        "CVE-2026-135510",
        "CVE-2026-135511",
        "CVE-2026-135512",
        "CVE-2026-135513",
        "CVE-2026-135514",
        "CVE-2026-135515",
        "CVE-2026-135516",
        "CVE-2026-135517",
        "CVE-2026-135518",
        "CVE-2026-135519",
        "CVE-2026-135520",
        "CVE-2026-135521",
        "CVE-2026-135522",
        "CVE-2026-135523",
        "CVE-2026-135524",
        "CVE-2026-135525",
        "CVE-2026-135526",
        "CVE-2026-135527",
        "CVE-2026-135528",
        "CVE-2026-135529",
        "CVE-2026-135530",
        "CVE-2026-135531",
        "CVE-2026-135532",
        "CVE-2026-135533",
        "CVE-2026-135534",
        "CVE-2026-135535",
        "CVE-2026-135536",
        "CVE-2026-135537",
        "CVE-2026-135538",
        "CVE-2026-135539",
        "CVE-2026-135540",
        "CVE-2026-135541",
        "CVE-2026-135542",
        "CVE-2026-135543",
        "CVE-2026-135544",
        "CVE-2026-135545",
        "CVE-2026-135546",
        "CVE-2026-135547",
        "CVE-2026-135548",
        "CVE-2026-135549",
        "CVE-2026-135550",
        "CVE-2026-135551",
        "CVE-2026-135552",
        "CVE-2026-135553",
        "CVE-2026-135554",
        "CVE-2026-135555",
        "CVE-2026-135556",
        "CVE-2026-135557",
        "CVE-2026-135558",
        "CVE-2026-117902",
        "CVE-2026-135610",
        "CVE-2026-136226",
        "CVE-2026-136227",
        "CVE-2026-130020",
        "CVE-2026-130021"
      ],
      "title": "Firefox 与 Thunderbird 修复多项高危漏洞",
      "summary": "Mozilla 11 月 24 日发布多个版本的安全更新，修复浏览器和邮件客户端中的高危问题。",
      "impact": "涉及旧版 Firefox、Firefox ESR 及 Thunderbird。适用平台和具体漏洞因产品和版本分支而异。",
      "fix": "Firefox 更新至 161，ESR 分支更新至 153.8 或 115.46。Thunderbird 更新至 161，ESR 更新至 153.8。也可安装系统或应用商店提供的同一分支后续安全版本。",
      "sources": [
        {
          "name": "Mozilla MFSA 2026-131",
          "url": "https://www.mozilla.org/en-US/security/advisories/mfsa2026-131/"
        },
        {
          "name": "Mozilla MFSA 2026-132",
          "url": "https://www.mozilla.org/en-US/security/advisories/mfsa2026-132/"
        },
        {
          "name": "Mozilla MFSA 2026-133",
          "url": "https://www.mozilla.org/en-US/security/advisories/mfsa2026-133/"
        },
        {
          "name": "Mozilla MFSA 2026-134",
          "url": "https://www.mozilla.org/en-US/security/advisories/mfsa2026-134/"
        },
        {
          "name": "Mozilla MFSA 2026-135",
          "url": "https://www.mozilla.org/en-US/security/advisories/mfsa2026-135/"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-132779",
      "date": "2026-11-23",
      "publishedAt": "2026-11-23T15:00:00.000Z",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Nginx"
      ],
      "level": "notice",
      "badge": "Nginx",
      "aliases": [],
      "title": "Nginx 发布 TLS 早期数据安全更新",
      "summary": "Nginx 修复启用 TLS 1.3 早期数据时可能造成 CPU 占用过高的漏洞。",
      "impact": "涉及部分启用 TLS 1.3 早期数据的受影响部署。Nginx 开源版公告列出的受影响范围为 1.21.4 至 1.31.9。",
      "fix": "开源稳定版升级至 1.30.8 或更新版本，主线版升级至 1.31.10 或更新版本。Nginx Plus 按 F5 公告核对对应版本。",
      "sources": [
        {
          "name": "Nginx 官方安全公告",
          "url": "https://nginx.org/en/security_advisories.html"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-132779"
        }
      ],
      "score": 6.9,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-125812",
      "date": "2026-11-23",
      "publishedAt": "2026-11-23T11:36:48.000Z",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "WP Rocket",
        "WordPress"
      ],
      "level": "critical",
      "badge": "WP Rocket",
      "aliases": [],
      "title": "WordPress 插件 WP Rocket 严重漏洞出现利用活动",
      "summary": "WP Rocket 的部分功能存在远程代码执行风险，Patchstack 已在真实站点防护流量中观测到利用尝试。",
      "impact": "涉及 WP Rocket 3.15 至 3.24.1 且启用了 CSS 背景图延迟加载或本地托管 Google Fonts 的站点。",
      "fix": "升级到 3.24.2 或更新安全版本。暂不能升级时停用上述两项功能，按厂商说明处置，并检查文件和站点账户是否有异常。",
      "sources": [
        {
          "name": "WP Rocket 官方安全公告",
          "url": "https://wp-rocket.me/docs/wp-rocket-security-advisory-and-mitigation-steps-for-cve-2026-125812/"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-125812"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-134815",
      "date": "2026-11-23",
      "publishedAt": "2026-11-22T21:22:14.052Z",
      "kev": null,
      "category": "runtime",
      "kind": "vulnerability",
      "products": [
        "simple-git",
        "@simple-git/argv-parser"
      ],
      "level": "critical",
      "badge": "simple-git",
      "aliases": [],
      "title": "npm 依赖 simple-git 命令注入漏洞",
      "summary": "CVE 记录给出 CVSS 4.0 评分 9.2，维护者已发布修复。",
      "impact": "涉及 Node.js 生态的 npm 包。simple-git 低于 4.1.0 或 @simple-git/argv-parser 低于 3.0.0 的应用应核对依赖。会将不受信任的输入传给 Git 的服务和 CI 工具应优先排查。",
      "fix": "检查应用及 CI 工具的直接和传递依赖，更新锁文件。将 simple-git 升级至 4.1.0 或更高版本，将独立使用的 @simple-git/argv-parser 升级至 3.0.0 或更高版本，然后重建并部署。",
      "sources": [
        {
          "name": "维护者发布说明",
          "url": "https://github.com/steveukx/git-js/releases/tag/simple-git%404.1.0"
        },
        {
          "name": "GitHub 安全公告",
          "url": "https://github.com/advisories/GHSA-24pq-g7mp-w876"
        },
        {
          "name": "argv-parser 维护者发布",
          "url": "https://github.com/steveukx/git-js/releases/tag/%40simple-git%2Fargv-parser%403.0.0"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-134815"
        }
      ],
      "score": 9.2,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-134624",
      "date": "2026-11-23",
      "publishedAt": "2026-11-22T19:10:45.282Z",
      "kev": "2026-11-23",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "MailAssure"
      ],
      "level": "critical",
      "badge": "Mail",
      "aliases": [],
      "title": "MailAssure 云邮件安全漏洞",
      "summary": "CISA 已将该漏洞列入已知遭利用目录。厂商 CVE 记录列出了受影响的服务构建。",
      "impact": "N-able MailAssure（SpamExperts）低于 20261121.1943 的构建。",
      "fix": "联系 N-able 确认实例已更新至 20261121.1943 或更高构建，并按厂商公告检查相关服务。",
      "sources": [
        {
          "name": "N-able",
          "url": "https://me.n-able.com/s/security-advisory/aArVy0000002mrlKAA"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-134624"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 9.3,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-120705",
      "date": "2026-11-23",
      "kev": "2026-11-27",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "GeoServer"
      ],
      "level": "high",
      "badge": "GeoServer",
      "aliases": [],
      "title": "GeoServer WFS 高危漏洞已遭利用",
      "summary": "GeoServer 的 WFS 服务存在输入校验漏洞，可能造成服务器文件泄露。CISA 于 11 月 27 日列入已知遭利用目录。",
      "impact": "涉及 GeoServer 2.27.6 及更早版本、2.28.0–2.28.5 和 3.0.0–3.0.1。重点排查对不受信网络开放 WFS 服务的部署。",
      "fix": "按分支升级至 GeoServer 2.27.7、2.28.6、3.0.2 或更新安全版本。公网部署应优先更新，并检查日志和存储查询有无异常。",
      "sources": [
        {
          "name": "GeoServer 项目安全公告",
          "url": "https://github.com/geoserver/geoserver/security/advisories/GHSA-39mw-5chv-jh47"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 8.6,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-129243",
      "date": "2026-11-23",
      "kev": "2026-11-27",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "GeoServer"
      ],
      "level": "high",
      "badge": "GeoServer",
      "aliases": [],
      "title": "GeoServer 服务权限绕过漏洞已遭利用",
      "summary": "GeoServer 服务权限校验存在高危漏洞，部分受限操作可能被未授权访问。CISA 于 11 月 27 日列入已知遭利用目录。",
      "impact": "涉及 GeoServer 2.27.6 及更早版本、2.28.0–2.28.5 和 3.0.0–3.0.1。使用服务权限规则来管控访问的部署应优先核查。",
      "fix": "按分支升级至 GeoServer 2.27.7、2.28.6、3.0.2 或更新安全版本。公网部署应优先更新，并检查日志和存储查询有无异常。",
      "sources": [
        {
          "name": "GeoServer 项目安全公告",
          "url": "https://github.com/geoserver/geoserver/security/advisories/GHSA-rv5g-g2r9-58rj"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 8.8,
      "metric": "CVSS 4.0"
    },
    {
      "id": "OPENROUTER-NOVITA-20261122",
      "date": "2026-11-22",
      "publishedAt": "2026-11-22T10:00:00.000Z",
      "kev": null,
      "category": "incident",
      "kind": "incident",
      "products": [
        "OpenRouter",
        "Novita"
      ],
      "level": "high",
      "badge": "云服务",
      "aliases": [],
      "title": "OpenRouter 与 Novita 通报部分请求的数据处理风险",
      "summary": "OpenRouter 和 Novita 于 11 月 22 日发布通报。部分经 Novita 处理的模型请求被转给上游服务。",
      "impact": "通报涉及 2026 年 5 月 28 日至 11 月 11 日期间部分由 Novita 处理的模型请求，其中包括经 OpenRouter 路由的请求。具体影响以厂商通知和调用记录为准。",
      "fix": "查看厂商的受影响通知并按调用时间、模型和供应商核对日志。若相关请求包含仍有效的 API 密钥、令牌或密码，应尽快轮换这些凭据。",
      "sources": [
        {
          "name": "OpenRouter 官方公告",
          "url": "https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/"
        },
        {
          "name": "Novita 官方公告",
          "url": "https://novita.ai/blog/minimax-requests-privacy-notice/"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-139934",
      "date": "2026-11-20",
      "publishedAt": "2026-11-20T15:25:55.000Z",
      "kev": "2026-12-04",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Azure API Management"
      ],
      "level": "critical",
      "badge": "Azure",
      "aliases": [],
      "title": "Azure API Management 严重漏洞已遭利用",
      "summary": "Azure API Management 经典层的授权漏洞可能导致凭据泄露。微软已修复平台问题。CISA 于 12 月 4 日将该漏洞列入已知遭利用目录。",
      "impact": "主要涉及收到微软安全通知的 Azure API Management 经典层实例。应核对其中存储或引用的密钥和凭据，包括与实例关联的 Key Vault 密钥。",
      "fix": "在 Azure 服务运行状况中核对受影响资源。按微软指引重新签发或轮换受影响的凭据，更新依赖方后撤销旧凭据，同时排查相关服务的异常访问。",
      "sources": [
        {
          "name": "挪威国家安全局初始通报",
          "url": "https://nsm.no/aktuelt/nsm-deler-tiltak-mot-sarbarhet-i-azure-api-management"
        },
        {
          "name": "微软安全更新指南",
          "url": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139934"
        },
        {
          "name": "微软凭据轮换指引",
          "url": "https://techcommunity.microsoft.com/blog/integrationsonazureblog/rotating-credentials-in-azure-api-management/4575478"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-132825",
      "date": "2026-11-20",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "GitLab",
        "Ruby"
      ],
      "level": "critical",
      "badge": "GitLab",
      "aliases": [],
      "title": "自建 GitLab 发布 Ruby 安全补丁",
      "summary": "GitLab 沿用 Ruby 项目的严重评级，CVE 记录另列 MITRE 的 CVSS 3.1 评分 7.4（高危）。",
      "impact": "影响使用受影响 Ruby 版本的自建 GitLab CE/EE。满足漏洞触发条件时，存在远程执行代码的风险。",
      "fix": "按所在分支升级至 GitLab 19.6.1、19.5.8、19.4.10 或更新版本。官方安装包和镜像已含修复。自行编译部署时，按实际运行的 Ruby 分支升级至 3.3.14、3.4.13 或更新补丁版本。独立使用 Ruby 4.0 的环境应升级至 4.0.10 或更高版本。",
      "sources": [
        {
          "name": "GitLab 补丁公告",
          "url": "https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-6-1-released/"
        },
        {
          "name": "Ruby 项目安全公告",
          "url": "https://github.com/ruby/ruby/security/advisories/GHSA-34m4-m9fh-gqp5"
        },
        {
          "name": "Ruby 官方发布",
          "url": "https://www.ruby-lang.org/en/news/2026/11/18/multiple-vulnerabilities-in-regexp-and-string/"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-132825"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-99362",
      "date": "2026-11-19",
      "publishedAt": "2026-11-19T14:22:44.299Z",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Linux",
        "Linux 内核",
        "NFS"
      ],
      "level": "critical",
      "badge": "Linux",
      "aliases": [],
      "title": "Linux 内核 NFS 服务严重漏洞",
      "summary": "Linux 内核 NFS 服务存在内存越界写入风险，可能导致远程执行代码。Debian 于 11 月 27 日公布 Debian 12 安全更新。",
      "impact": "重点排查运行受影响 Linux 内核并启用 NFSv4.1 或更新次版本服务的主机，尤其是 NFS 服务可从不受信网络访问的部署。",
      "fix": "按所用发行版安装已修复的内核并重启核验。Debian 12 的 linux 源码包修复版本为 6.1.192-3。暂不能升级时，限制 NFS 服务仅供可信主机访问，并停用不需要的导出。",
      "sources": [
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-99362"
        },
        {
          "name": "Debian LTS 安全公告",
          "url": "https://lists.debian.org/debian-lts-announce/2026/11/msg00069.html"
        },
        {
          "name": "Debian 安全跟踪",
          "url": "https://security-tracker.debian.org/tracker/CVE-2026-99362"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-115560",
      "date": "2026-11-19",
      "publishedAt": "2026-11-19T14:08:31.000Z",
      "kev": null,
      "category": "runtime",
      "kind": "vulnerability",
      "products": [
        "PHP"
      ],
      "level": "critical",
      "badge": "PHP",
      "aliases": [],
      "title": "PHP 会话序列化严重漏洞",
      "summary": "PHP 已发布安全更新。受影响配置在特定条件下存在远程代码执行风险。",
      "impact": "涉及 PHP 会话处理组件和部分会话配置。PHP 8.2、8.3、8.4 和 8.5 分支请按公告核对修复版本。",
      "fix": "按分支安装 PHP 8.2.36、8.3.37、8.4.28、8.5.13 或后续安全版本。发行版维护构建请核对发行版的补丁说明。",
      "sources": [
        {
          "name": "PHP 安全公告",
          "url": "https://github.com/php/php-src/security/advisories/GHSA-658j-r8rw-q6mx"
        },
        {
          "name": "PHP 更新日志",
          "url": "https://www.php.net/ChangeLog-8.php#8.5.13"
        }
      ],
      "score": 9.2,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-126714",
      "date": "2026-11-19",
      "publishedAt": "2026-11-19T14:06:39.000Z",
      "kev": null,
      "category": "runtime",
      "kind": "vulnerability",
      "products": [
        "PHP"
      ],
      "level": "critical",
      "badge": "PHP",
      "aliases": [],
      "title": "PHP 会话文件处理严重漏洞",
      "summary": "PHP 安全团队已为内置文件会话处理组件发布修复。受影响的应用在特定条件下可能发生远程代码执行。",
      "impact": "使用 PHP 内置文件会话处理器的应用。受支持的 8.2、8.3、8.4 和 8.5 分支，请按对应修复版本核对。",
      "fix": "按分支至少升级至 PHP 8.2.36、8.3.37、8.4.28 或 8.5.13。由发行版维护的构建，请安装发行版提供的对应安全补丁。",
      "sources": [
        {
          "name": "PHP 安全公告",
          "url": "https://github.com/php/php-src/security/advisories/GHSA-fm2m-fjf5-v3cp"
        },
        {
          "name": "PHP 更新日志",
          "url": "https://www.php.net/ChangeLog-8.php"
        }
      ],
      "score": 9.2,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-123890",
      "date": "2026-11-19",
      "publishedAt": "2026-11-19T14:02:38.017Z",
      "kev": "2026-11-20",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "VMware"
      ],
      "level": "critical",
      "badge": "VMware",
      "aliases": [],
      "title": "VMware vCenter 认证绕过漏洞",
      "summary": "Broadcom 已发布补丁。CISA 确认漏洞已遭利用。",
      "impact": "vCenter 9.1、9.0、8.0 和 7.0 分支。可能导致未经授权访问。",
      "fix": "按分支升级至 9.1.1.0200、9.0.2.0200 或 8.0 U3m。7.0 延长支持客户请联系 Broadcom。优先处理管理界面暴露的实例。",
      "sources": [
        {
          "name": "Broadcom",
          "url": "https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39495"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-123890"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.x"
    },
    {
      "id": "CVE-2026-131914",
      "date": "2026-11-19",
      "publishedAt": "2026-11-19T01:29:12.970Z",
      "kev": "2026-11-24",
      "category": "runtime",
      "kind": "vulnerability",
      "products": [
        "Idunno.AntiCsrf",
        "ASP.NET"
      ],
      "level": "critical",
      "badge": "ASP.NET",
      "aliases": [],
      "title": "ASP.NET 旧版 AntiCsrf 组件漏洞已遭利用",
      "summary": "CISA 于 11 月 24 日收录该漏洞。CVE 发布方评为严重，旧组件已停止维护。",
      "impact": "涉及使用 Idunno.AntiCsrf 旧版组件的 ASP.NET WebForms 应用，包含已发布的 0.9.1 Beta 等旧版本。",
      "fix": "检查应用及依赖是否仍引用 Idunno.AntiCsrf。已确认使用该组件的团队应停用并替换为仍受维护的防跨站请求伪造方案，替换前优先限制受影响应用的暴露。",
      "sources": [
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-131914"
        },
        {
          "name": "CISA 已知遭利用目录",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 9.3,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-132165",
      "date": "2026-11-19",
      "publishedAt": "2026-11-18T17:43:11.000Z",
      "kev": "2026-11-24",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Drupal"
      ],
      "level": "critical",
      "badge": "Drupal",
      "aliases": [],
      "title": "Drupal 核心严重漏洞已遭利用",
      "summary": "Drupal 安全团队确认有实际利用报告，CISA 于 11 月 24 日将该漏洞列入已知遭利用目录。",
      "impact": "涉及仍在运行受影响版本的 Drupal 10 和 11 站点。漏洞可能导致未授权人员接管站点或运行代码。",
      "fix": "Drupal 10.6.x 升级至 10.6.22，11.3.x 升级至 11.3.22，11.4.x 升级至 11.4.13，或应用对应分支的更新安全版本。旧分支应迁移至受支持版本。暂不能升级时，按 Drupal 官方指引限制安装程序的访问。",
      "sources": [
        {
          "name": "Drupal 安全公告",
          "url": "https://www.drupal.org/sa-core-2026-017"
        },
        {
          "name": "CISA 已知遭利用目录",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "PHP-2026-11",
      "date": "2026-11-19",
      "kev": null,
      "category": "runtime",
      "kind": "vulnerability",
      "products": [
        "PHP"
      ],
      "level": "critical",
      "badge": "PHP",
      "aliases": [
        "CVE-2026-129182",
        "CVE-2026-129289",
        "CVE-2026-129474",
        "CVE-2026-129481",
        "CVE-2026-129496"
      ],
      "title": "PHP 8.2 至 8.5 严重漏洞更新",
      "summary": "PHP 发布了多个分支的安全修复。本条汇总同批次其余五项严重漏洞。",
      "impact": "五项风险的官方 CVSS 4.0 基础评分均为 9.2，影响范围随 CVE 和分支而异。部分问题仅涉及 PHP 8.5。",
      "fix": "按分支安装 PHP 8.2.36、8.3.37、8.4.28、8.5.13 或后续安全版本。发行版维护构建请核对发行版的补丁说明。",
      "sources": [
        {
          "name": "PHP 更新日志",
          "url": "https://www.php.net/ChangeLog-8.php#8.5.13"
        },
        {
          "name": "PHP 安全公告",
          "url": "https://github.com/php/php-src/security/advisories"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-133968",
      "date": "2026-11-18",
      "publishedAt": "2026-11-18T15:45:41.000Z",
      "kev": "2026-11-23",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "MONAI Label"
      ],
      "level": "critical",
      "badge": "MONAI",
      "aliases": [],
      "title": "MONAI Label 文件写入漏洞",
      "summary": "官方已发布修复。CISA 于 11 月 23 日确认漏洞已遭利用。",
      "impact": "MONAI Label 0.8.6 以前版本存在未经授权写入文件的风险。",
      "fix": "升级至 0.8.6 或更高版本。升级前严格限制服务访问，仅允许受信任用户访问。",
      "sources": [
        {
          "name": "MONAI 项目",
          "url": "https://github.com/Project-MONAI/MONAILabel/releases/tag/0.8.6"
        },
        {
          "name": "MONAI 项目安全公告",
          "url": "https://github.com/Project-MONAI/MONAILabel/security/advisories/GHSA-qc22-rmgc-vg94"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-121810",
      "date": "2026-11-18",
      "publishedAt": "2026-11-18T15:23:29.375Z",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Nginx"
      ],
      "level": "critical",
      "badge": "Nginx",
      "aliases": [],
      "title": "Nginx 安全更新",
      "summary": "CVE 发布方已公布漏洞及修复信息，请核对设备和软件版本。",
      "impact": "涉及 Nginx 的部分构建。请按所用版本、平台与厂商的受影响范围核对。",
      "fix": "按所用分支升级至 1.31.9、1.30.7 或更新的修复版本。商业版本与发行版维护构建请参照对应厂商公告。",
      "sources": [
        {
          "name": "Nginx 安全公告",
          "url": "https://nginx.org/en/security_advisories.html"
        },
        {
          "name": "Nginx 安全公告",
          "url": "https://my.f5.com/manage/s/article/K000163927"
        }
      ],
      "score": 9.2,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-123007",
      "date": "2026-11-18",
      "publishedAt": "2026-11-18T15:23:29.008Z",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Nginx"
      ],
      "level": "critical",
      "badge": "Nginx",
      "aliases": [],
      "title": "Nginx HTTP/2 内存破坏严重漏洞",
      "summary": "Nginx 发布补丁修复 HTTP/2 内存破坏问题，面向外网的实例应优先更新。",
      "impact": "涉及启用 HTTP/2 的受影响 Nginx 开源版或 Nginx Plus 配置。开源版受影响范围为 1.9.5 至 1.31.8，各分支以厂商公告为准。",
      "fix": "稳定版升级至 1.30.7 或更新版本，主线版升级至 1.31.9 或更新版本。Nginx Plus 用户按 F5 支持矩阵升级。",
      "sources": [
        {
          "name": "Nginx",
          "url": "https://nginx.org/en/security_advisories.html"
        },
        {
          "name": "F5",
          "url": "https://my.f5.com/manage/s/article/K000163926"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-123007"
        }
      ],
      "score": 9.2,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-113425",
      "date": "2026-11-18",
      "publishedAt": "2026-11-18T15:23:28.642Z",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Nginx"
      ],
      "level": "critical",
      "badge": "Nginx",
      "aliases": [],
      "title": "Nginx 安全更新",
      "summary": "CVE 发布方已公布漏洞及修复信息，请核对设备和软件版本。",
      "impact": "涉及 Nginx 的部分构建。请按所用版本、平台与厂商的受影响范围核对。",
      "fix": "按所用分支升级至 1.31.9、1.30.7 或更新的修复版本。商业版本与发行版维护构建请参照对应厂商公告。",
      "sources": [
        {
          "name": "Nginx 安全公告",
          "url": "https://nginx.org/en/security_advisories.html"
        },
        {
          "name": "Nginx 安全公告",
          "url": "https://my.f5.com/manage/s/article/K000163931"
        }
      ],
      "score": 9.2,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-123634",
      "date": "2026-11-18",
      "publishedAt": "2026-11-18T15:23:28.277Z",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Nginx"
      ],
      "level": "critical",
      "badge": "Nginx",
      "aliases": [],
      "title": "Nginx 安全更新",
      "summary": "CVE 发布方已公布漏洞及修复信息，请核对设备和软件版本。",
      "impact": "涉及 Nginx 的部分构建。请按所用版本、平台与厂商的受影响范围核对。",
      "fix": "按所用分支升级至 1.31.9、1.30.7 或更新的修复版本。商业版本与发行版维护构建请参照对应厂商公告。",
      "sources": [
        {
          "name": "Nginx 安全公告",
          "url": "https://nginx.org/en/security_advisories.html"
        },
        {
          "name": "Nginx 安全公告",
          "url": "https://my.f5.com/manage/s/article/K000163925"
        }
      ],
      "score": 9.2,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-118899",
      "date": "2026-11-18",
      "publishedAt": "2026-11-18T15:23:27.916Z",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Nginx"
      ],
      "level": "high",
      "badge": "Nginx",
      "aliases": [],
      "title": "Nginx 安全更新",
      "summary": "CVE 发布方已公布漏洞及修复信息，请核对设备和软件版本。",
      "impact": "涉及 Nginx 的部分构建。请按所用版本、平台与厂商的受影响范围核对。",
      "fix": "按所用分支升级至 1.31.9、1.30.7 或更新的修复版本。商业版本与发行版维护构建请参照对应厂商公告。",
      "sources": [
        {
          "name": "Nginx 安全公告",
          "url": "https://nginx.org/en/security_advisories.html"
        },
        {
          "name": "Nginx 安全公告",
          "url": "https://my.f5.com/manage/s/article/K000163930"
        }
      ],
      "score": 8.7,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-123633",
      "date": "2026-11-18",
      "publishedAt": "2026-11-18T15:23:27.197Z",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Nginx"
      ],
      "level": "critical",
      "badge": "Nginx",
      "aliases": [],
      "title": "Nginx 安全更新",
      "summary": "CVE 发布方已公布漏洞及修复信息，请核对设备和软件版本。",
      "impact": "涉及 Nginx 的部分构建。请按所用版本、平台与厂商的受影响范围核对。",
      "fix": "按所用分支升级至 1.31.9、1.30.7 或更新的修复版本。商业版本与发行版维护构建请参照对应厂商公告。",
      "sources": [
        {
          "name": "Nginx 安全公告",
          "url": "https://nginx.org/en/security_advisories.html"
        },
        {
          "name": "Nginx 安全公告",
          "url": "https://my.f5.com/manage/s/article/K000163928"
        }
      ],
      "score": 9.2,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-114938",
      "date": "2026-11-18",
      "publishedAt": "2026-11-17T21:32:03.183Z",
      "kev": null,
      "category": "runtime",
      "kind": "vulnerability",
      "products": [
        "Java"
      ],
      "level": "high",
      "badge": "Java",
      "aliases": [],
      "title": "Oracle Java SE 编译器漏洞",
      "summary": "Oracle 发布 11 月关键安全更新，修复 Java SE 及部分 GraalVM 版本中的编译器漏洞。",
      "impact": "Oracle Java SE 的部分 8、17、21、25、27 分支与部分 GraalVM 版本。按 Oracle 风险矩阵核对具体构建号。",
      "fix": "更新到所用供应商提供的已修复构建。Oracle Java SE 可按分支选用 8u513、17.0.21.1、21.0.13.1、25.0.5.1 或 27.0.1.1。",
      "sources": [
        {
          "name": "Oracle 安全公告",
          "url": "https://www.oracle.com/security-alerts/cspunov2026.html"
        },
        {
          "name": "Oracle 版本说明",
          "url": "https://docs.oracle.com/en-us/iaas/releasenotes/java-management/jdk-cspu-november-2026.htm"
        },
        {
          "name": "CISA 公告",
          "url": "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/4332a87"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-114938"
        }
      ],
      "score": 8.1,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-129448",
      "date": "2026-11-17",
      "publishedAt": "2026-11-17T11:03:49.685Z",
      "kev": "2026-11-20",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Apache Roller"
      ],
      "level": "critical",
      "badge": "Roller",
      "aliases": [],
      "title": "Apache Roller 反序列化严重漏洞",
      "summary": "CISA 已将该漏洞列入已知遭利用目录。建议优先核对受影响资产。",
      "impact": "Apache Roller 4.0.0 至 6.1.5 之前的受影响版本，存在远程代码执行风险。",
      "fix": "升级至 Apache Roller 6.1.5 或更新的受支持版本。",
      "sources": [
        {
          "name": "Apache 官方公告",
          "url": "https://lists.apache.org/thread/lnz4s26tv6hdo03wngtdbpfj4hg4gtds"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-129448"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-125160",
      "date": "2026-11-17",
      "publishedAt": "2026-11-17T10:00:00.000Z",
      "kev": "2026-11-30",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "TYPO3 CMS"
      ],
      "level": "notice",
      "badge": "TYPO3",
      "aliases": [],
      "title": "TYPO3 表单组件信息泄露漏洞已遭利用",
      "summary": "TYPO3 表单框架可能在错误信息中暴露上传文件的路径。项目已确认遭利用，CISA 于 11 月 30 日列入已知遭利用目录。",
      "impact": "重点核查使用 TYPO3 表单框架处理文件上传的站点。公告列出的受影响分支覆盖 10 至 14。",
      "fix": "按分支升级至 10.4.63 ELTS、11.5.57 ELTS、12.4.52 ELTS、13.4.40 LTS、14.3.12 LTS 或更新安全版本，核查公开的上传文件是否含敏感信息。",
      "sources": [
        {
          "name": "TYPO3 官方安全公告",
          "url": "https://news.typo3.com/security/advisory/typo3-core-sa-2026-029"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-125160"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 6.3,
      "metric": "CVSS 4.0"
    },
    {
      "id": "OPTI-2026-11-16",
      "date": "2026-11-17",
      "publishedAt": "2026-11-17T01:02:57.699Z",
      "kev": "2026-11-24",
      "category": "incident",
      "kind": "incident",
      "products": [
        "Optimizely"
      ],
      "level": "high",
      "badge": "Opti",
      "aliases": [
        "CVE-2026-132224"
      ],
      "title": "Optimizely 通报网站实验服务安全事件",
      "summary": "Optimizely 已修复问题并通知相关客户。CISA 于 11 月 24 日将这起事件对应的 CVE-2026-132224 纳入已知遭利用目录。",
      "impact": "事件涉及部分 Web Experimentation 项目。厂商已直接通知相关客户。",
      "fix": "Web Experimentation 客户请查阅厂商通知，并按通知核对受影响项目及网站访问期间的潜在影响。",
      "sources": [
        {
          "name": "Optimizely",
          "url": "https://support.optimizely.com/hc/en-us/articles/50521849710605-Security-Advisory-Web-Experimentation-Security-Incident-Updated-November-19-2026"
        },
        {
          "name": "Optimizely 首次通报",
          "url": "https://status.optimizely.com/incidents/ftw0fh9wx43z"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-132224"
        },
        {
          "name": "CISA 已知遭利用目录",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 7.1,
      "metric": "CVSS 4.0"
    },
    {
      "id": "JAVA-2026-11",
      "date": "2026-11-17",
      "kev": null,
      "category": "runtime",
      "kind": "vulnerability",
      "products": [
        "Java"
      ],
      "level": "high",
      "badge": "Java",
      "aliases": [
        "CVE-2026-86144",
        "CVE-2026-114939",
        "CVE-2026-114940",
        "CVE-2026-114941",
        "CVE-2026-114942"
      ],
      "title": "Oracle Java 11 月高危漏洞补报",
      "summary": "Oracle 11 月补丁还修复五项在 Java SE 风险矩阵中评分为 7.0 至 7.5 的漏洞。",
      "impact": "涉及 Oracle Java SE、JavaFX 或 GraalVM 的部分版本。适用范围和版本随编号而异，请核对 Oracle 风险矩阵。",
      "fix": "安装当前产品与分支适用的 Oracle 11 月安全更新。Oracle Java SE 可按分支核对 8u513、11.0.33.1、17.0.21.1、21.0.13.1、25.0.5.1 或 27.0.1.1。JavaFX 和 GraalVM 依各自版本说明更新。",
      "sources": [
        {
          "name": "Oracle 11 月安全公告",
          "url": "https://www.oracle.com/security-alerts/cspunov2026.html"
        },
        {
          "name": "Oracle Java 修复版本",
          "url": "https://docs.oracle.com/en-us/iaas/releasenotes/java-management/jdk-cspu-november-2026.htm"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-133323",
      "date": "2026-11-16",
      "kev": "2026-11-25",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Mitel MiCollab"
      ],
      "level": "critical",
      "badge": "Mitel",
      "aliases": [
        "CVE-2026-133275",
        "CVE-2026-133303",
        "CVE-2026-133311",
        "CVE-2026-133324"
      ],
      "title": "Mitel MiCollab 会议组件多项漏洞已遭利用",
      "summary": "Mitel 通报语音、网页及视频会议组件存在五项漏洞，其中最高评分为 CVSS 3.1 10.0。CISA 于 11 月 25 日将这五项列入已知遭利用目录。",
      "impact": "涉及 MiCollab 10.3（10.3.0.18）及更早的受支持版本；外部可访问的会议组件应优先排查。",
      "fix": "升级到 10.3.0.18 后安装厂商专用安全补丁，或升级到已包含修复的更新版本。暂不能升级时，限制会议组件的外部访问，并排查异常活动。",
      "sources": [
        {
          "name": "Mitel 安全公告",
          "url": "https://www.mitel.com/support/security-advisories/mitel-product-security-advisory-misa-2026-0012"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-133323"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 10,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-123039",
      "date": "2026-11-12",
      "publishedAt": "2026-11-12T14:02:13.665Z",
      "kev": "2026-11-13",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Check Point Gaia"
      ],
      "level": "high",
      "badge": "Check Point",
      "aliases": [],
      "title": "Check Point Gaia 权限提升漏洞",
      "summary": "CISA 已将该漏洞列入已知遭利用目录。建议优先核对受影响资产。",
      "impact": "使用受影响 Gaia OS 和 Jumbo Hotfix 构建的 Quantum Security Gateway 或 Quantum Security Management。",
      "fix": "按 Check Point 公告 sk1000362 核对所用 Gaia 分支和 Jumbo Hotfix Take，安装对应的修复或后续累积热修复。",
      "sources": [
        {
          "name": "Check Point 官方公告",
          "url": "https://support.checkpoint.com/results/sk/sk1000362"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-123039"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 7.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-123866",
      "date": "2026-11-12",
      "publishedAt": "2026-11-11T18:21:18.538Z",
      "kev": null,
      "category": "runtime",
      "kind": "vulnerability",
      "products": [
        "Node.js"
      ],
      "level": "high",
      "badge": "Node.js",
      "aliases": [],
      "title": "Node.js HTTP/2 内存泄露漏洞",
      "summary": "Node.js 官方将该漏洞评为高危，可能导致服务端响应缓冲区中的数据泄露。",
      "impact": "Node.js 22.x、24.x、26.x 的受影响构建，使用 HTTP/2 的服务应优先排查。",
      "fix": "升级至 22.23.5、24.22.3、26.13.1 或相应分支的更高版本，更新后重新部署。",
      "sources": [
        {
          "name": "Node.js",
          "url": "https://nodejs.org/en/blog/vulnerability/november-2026-security-releases"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-123866"
        }
      ],
      "score": 7.5,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-124194",
      "date": "2026-11-11",
      "publishedAt": "2026-11-10T16:00:00.000Z",
      "kev": "2026-11-10",
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Microsoft Outlook",
        "Microsoft 365 Apps",
        "Microsoft Office"
      ],
      "level": "notice",
      "badge": "Outlook",
      "aliases": [],
      "title": "微软 Outlook 安全漏洞已遭利用",
      "summary": "微软已为 Outlook 发布安全修复。CISA 将该漏洞纳入已知遭利用目录，使用相关办公套件的用户需优先检查。",
      "impact": "影响微软公告列明的 Microsoft 365 Apps 企业版、Office LTSC 2021 和 2024 中的受影响 Outlook 构建。",
      "fix": "通过对应 Office 更新通道安装微软 11 月安全补丁或后续受支持的更新，核对版本已达到厂商修复要求。",
      "sources": [
        {
          "name": "微软 Outlook 安全公告",
          "url": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-124194"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 6.5,
      "metric": "CVSS 3.1"
    },
    {
      "id": "NODEJS-2026-11",
      "date": "2026-11-11",
      "kev": null,
      "category": "runtime",
      "kind": "vulnerability",
      "products": [
        "Node.js"
      ],
      "level": "high",
      "badge": "Node.js",
      "aliases": [
        "CVE-2026-123863",
        "CVE-2026-123864",
        "CVE-2026-123865",
        "CVE-2026-123872",
        "CVE-2026-123874",
        "CVE-2026-126051"
      ],
      "title": "Node.js 11 月高危漏洞补报",
      "summary": "Node.js 11 月安全发布修复多项高危问题。本条汇总此前漏收录的六项。",
      "impact": "Node.js 22.x、24.x、26.x 的部分版本。受影响的发行线和功能请按各编号对应的官方公告核对。",
      "fix": "按所用分支升级至 22.23.5、24.22.3、26.13.1 或后续安全版本，并重新部署使用该运行时的服务。",
      "sources": [
        {
          "name": "Node.js 11 月公告",
          "url": "https://nodejs.org/en/blog/vulnerability/november-2026-security-releases"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-113964",
      "date": "2026-11-10",
      "publishedAt": "2026-11-09T20:28:00.168Z",
      "kev": null,
      "category": "mobile",
      "kind": "vulnerability",
      "products": [
        "iOS",
        "macOS"
      ],
      "level": "notice",
      "badge": "Apple",
      "aliases": [],
      "title": "Apple 修复蓝牙配对安全问题",
      "summary": "Apple 修复了可能造成未经授权配对的逻辑缺陷。",
      "impact": "受影响的 iPhone、iPad 和 Mac，具体机型与分支以各自的 Apple 安全更新说明为准。",
      "fix": "受支持设备请在系统设置中安装对应分支的最新安全更新。iOS 和 iPadOS 27 分支至少升至 27.2.1，macOS Golden Gate 至少升至 27.2.1。",
      "sources": [
        {
          "name": "Apple iOS",
          "url": "https://support.apple.com/en-us/149715"
        },
        {
          "name": "Apple macOS",
          "url": "https://support.apple.com/en-us/149718"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-113964"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-133469",
      "date": "2026-11-10",
      "kev": "2026-11-25",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Xen Orchestra",
        "Xen Orchestra Appliance"
      ],
      "level": "critical",
      "badge": "Xen",
      "aliases": [],
      "title": "Xen Orchestra 认证绕过漏洞已遭利用",
      "summary": "Vates 确认 Xen Orchestra 的认证绕过漏洞已遭利用。CISA 于 11 月 25 日列入已知遭利用目录。",
      "impact": "涉及低于 6.9.2 的稳定通道及低于 6.10.1 的最新通道，也涉及运行受影响版本的 Xen Orchestra Appliance。",
      "fix": "按通道升级到 6.9.2、6.10.1 或更新的安全版本。将管理界面放在专用管理网络。发现入侵迹象时，按厂商指南排查并轮换相关凭据。",
      "sources": [
        {
          "name": "Vates 安全公告",
          "url": "https://docs.vates.tech/security-advisories/advisories/2026/vates-sa-2026-062/"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-133469"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "KB5132061",
      "date": "2026-11-10",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Windows"
      ],
      "level": "notice",
      "badge": "Windows",
      "aliases": [],
      "title": "Windows 11 发布 11 月安全更新",
      "summary": "微软发布 Windows 11 累积安全更新 KB5132061，覆盖 24H2、25H2 和 26H2。",
      "impact": "Windows 11 24H2 企业版和教育版，以及 25H2、26H2。微软记录了部分设备的更新安装问题。",
      "fix": "通过 Windows Update 或组织更新服务部署最新适用的累积更新，并核对微软公告中的已知问题和安装前置条件。",
      "sources": [
        {
          "name": "Microsoft",
          "url": "https://support.microsoft.com/en-au/servicing/os/windows-11/2026/11/kb5132061-windows-11-24h2-25h2-26h2-security-update"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "WIN11-2026-11",
      "date": "2026-11-10",
      "kev": null,
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Windows"
      ],
      "level": "critical",
      "badge": "Windows",
      "aliases": [
        "CVE-2026-109459",
        "CVE-2026-112967",
        "CVE-2026-113749",
        "CVE-2026-113752",
        "CVE-2026-113753",
        "CVE-2026-113825",
        "CVE-2026-113856",
        "CVE-2026-113859",
        "CVE-2026-113860",
        "CVE-2026-113861",
        "CVE-2026-113862",
        "CVE-2026-113864",
        "CVE-2026-113865",
        "CVE-2026-116710",
        "CVE-2026-116928",
        "CVE-2026-118145",
        "CVE-2026-118146",
        "CVE-2026-118148",
        "CVE-2026-118737",
        "CVE-2026-119382",
        "CVE-2026-119947",
        "CVE-2026-119952",
        "CVE-2026-119958",
        "CVE-2026-119960",
        "CVE-2026-119961",
        "CVE-2026-119962",
        "CVE-2026-119963",
        "CVE-2026-119964",
        "CVE-2026-119966",
        "CVE-2026-119967",
        "CVE-2026-119969",
        "CVE-2026-125134",
        "CVE-2026-125136",
        "CVE-2026-125137"
      ],
      "title": "Windows 11 11 月严重漏洞汇总",
      "summary": "微软 11 月安全更新矩阵列出 34 个对至少一个 Windows 11 版本评为严重的 CVE。",
      "impact": "涉及 Windows 11 23H2、24H2、25H2、26H1、26H2 的部分版本和架构。每个 CVE 的适用范围以微软矩阵为准。",
      "fix": "通过 Windows Update 或组织的更新服务安装设备适用的最新累积安全更新。23H2 可核对 KB5131087，26H1 可核对 KB5132059，24H2、25H2、26H2 可核对 KB5132061。采用热补丁的组织请按微软对应说明核对。",
      "sources": [
        {
          "name": "微软安全更新指南",
          "url": "https://msrc.microsoft.com/update-guide/releaseNote/2026-Nov"
        },
        {
          "name": "微软 11 月 CVE 矩阵",
          "url": "https://api.msrc.microsoft.com/cvrf/v3.0/cvrf/2026-Nov"
        },
        {
          "name": "Windows 11 KB5131087",
          "url": "https://support.microsoft.com/help/5131087"
        },
        {
          "name": "Windows 11 KB5132059",
          "url": "https://support.microsoft.com/help/5132059"
        },
        {
          "name": "Windows 11 KB5132061",
          "url": "https://support.microsoft.com/help/5132061"
        },
        {
          "name": "Windows 11 热补丁",
          "url": "https://support.microsoft.com/help/5132043"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-125350",
      "date": "2026-11-09",
      "kev": "2026-11-10",
      "category": "system",
      "kind": "vulnerability",
      "products": [
        "Chrome",
        "Windows",
        "macOS",
        "Linux"
      ],
      "level": "high",
      "badge": "Chrome",
      "aliases": [],
      "title": "Chrome XML 处理高危漏洞已遭利用",
      "summary": "Google 确认 Chrome 的 XML 处理漏洞已在野利用。此条为补录，CISA 的原收录日期为 11 月 10 日。",
      "impact": "涉及未安装相应修复的 Chrome 桌面稳定版。其他 Chromium 浏览器需分别核对厂商公告。",
      "fix": "安装浏览器当前支持通道的最新安全版本并重启。这项修复随桌面稳定版 157.0.8103.50（Linux）及 157.0.8103.50 或 .51（Windows、macOS）推送。",
      "sources": [
        {
          "name": "Google Chrome 官方发布",
          "url": "https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_018223192.html"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-114713",
      "date": "2026-11-08",
      "publishedAt": "2026-11-08T02:31:48.387Z",
      "kev": "2026-11-13",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "UnrealIRCd"
      ],
      "level": "high",
      "badge": "UnrealIRCd",
      "aliases": [],
      "title": "UnrealIRCd 命令权限漏洞",
      "summary": "CISA 已将该漏洞列入已知遭利用目录。建议优先核对受影响资产。",
      "impact": "UnrealIRCd 6.0.0 至 6.2.7 的受影响部署。旧版分支请核对项目的维护状态。",
      "fix": "升级至 UnrealIRCd 6.2.7.1 或更新版本。适用的 UnrealIRCd 6 部署也可按项目公告安装官方热补丁。",
      "sources": [
        {
          "name": "UnrealIRCd 官方公告",
          "url": "https://forums.unrealircd.org/viewtopic.php?t=9487"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-114713"
        }
      ],
      "score": 8.6,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-90436",
      "date": "2026-11-06",
      "publishedAt": "2026-11-06T15:37:55.374Z",
      "kev": "2026-11-18",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Apache Axis"
      ],
      "level": "critical",
      "badge": "Axis",
      "aliases": [],
      "title": "Apache Axis 1.x 严重漏洞",
      "summary": "CISA 已将该漏洞列入已知遭利用目录。建议优先核对受影响资产。",
      "impact": "停止维护的 Apache Axis 1.x 发布版，包括 1.4。还需检查嵌入该旧库的第三方应用。",
      "fix": "使用第三方应用时，安装该应用厂商提供的安全更新。自行维护的 Axis 1.x 部署应优先迁移到受支持的替代方案，迁移前限制暴露。",
      "sources": [
        {
          "name": "Apache 安全通报",
          "url": "https://lists.apache.org/thread/8slf0j9gz35z56t0glt5h0ncwlbn4bdz"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-90436"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-115731",
      "date": "2026-11-04",
      "publishedAt": "2026-11-03T20:40:10.100Z",
      "kev": "2026-11-17",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Puppet Enterprise"
      ],
      "level": "critical",
      "badge": "Puppet",
      "aliases": [],
      "title": "Puppet Enterprise 反序列化严重漏洞",
      "summary": "CISA 已将该漏洞列入已知遭利用目录。建议优先核对受影响资产。",
      "impact": "Puppet Enterprise 2023.8、2025 和 2026 的受影响版本。可能导致服务端代码执行。",
      "fix": "按分支升级至 PE 2023.8.13、2025.12.1、2026.0.1 或更新的修复版本。",
      "sources": [
        {
          "name": "Puppet 官方版本公告",
          "url": "https://www.puppet.com/products/puppet-enterprise/whats-new"
        },
        {
          "name": "Perforce 安全公告",
          "url": "https://portal.perforce.com/s/cve/a91Qi000003IaHpIAK/report-deserialization-code-execution"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-115731"
        }
      ],
      "score": 9.4,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-58876",
      "date": "2026-11-02",
      "kev": null,
      "category": "mobile",
      "kind": "vulnerability",
      "products": [
        "Android"
      ],
      "level": "critical",
      "badge": "Android",
      "aliases": [
        "CVE-2026-55275",
        "CVE-2026-55283",
        "CVE-2026-58814",
        "CVE-2026-58882",
        "CVE-2026-58936",
        "CVE-2026-58984"
      ],
      "title": "Android 11 月系统组件严重漏洞",
      "summary": "Google 将本期 System 组件中的这七项漏洞列为严重，并在 11 月安全更新中提供修复。",
      "impact": "涉及 AOSP 14、15、16、16-qpr2 和 17 中的部分版本。具体影响按 CVE 和设备厂商公布的适配情况核对。",
      "fix": "在系统设置里安装设备厂商提供的 2026-11-01 或更新的 Android 安全补丁。2026-11-05 补丁级别也涵盖较早级别的修复。",
      "sources": [
        {
          "name": "Android 11 月公告",
          "url": "https://source.android.com/docs/security/bulletin/2026/2026-11-01?hl=zh-CN"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-103406",
      "date": "2026-10-29",
      "publishedAt": "2026-10-28T16:00:00.000Z",
      "kev": "2026-11-25",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Juniper Session Smart Conductor"
      ],
      "level": "critical",
      "badge": "Juniper",
      "aliases": [],
      "title": "Juniper Session Smart Conductor 严重漏洞已遭利用",
      "summary": "Juniper Session Smart Conductor 存在远程执行命令风险。CISA 于 11 月 25 日将该漏洞列入已知遭利用目录。",
      "impact": "涉及 Session Smart Conductor 7.0.5 之前、7.1.0 至 7.1.7 之前及 7.2.0 至 7.2.3 之前的版本。",
      "fix": "按分支升级至 7.0.5、7.1.7、7.2.3 或更新安全版本，将管理接口限制在受信网络，并检查异常管理活动。",
      "sources": [
        {
          "name": "Juniper 安全公告",
          "url": "https://supportportal.juniper.net/JSA112183"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-103406"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-119977",
      "date": "2026-10-28",
      "kev": "2026-11-03",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "WordPress"
      ],
      "level": "high",
      "badge": "WordPress",
      "aliases": [],
      "title": "WordPress 核心升级流程漏洞已遭利用",
      "summary": "WordPress 核心在全量包升级期间存在短暂的远程代码执行风险。此条为补录，CISA 原收录日期为 11 月 3 日。",
      "impact": "影响 WordPress 4.7 至 7.1.3 中未安装对应分支补丁的版本，风险集中于全量包更新期间。",
      "fix": "使用 WordPress 官方渠道安装所在分支的最新安全版本，主版本 7.1 至少更新到 7.1.4。核查升级期间的日志和异常文件。",
      "sources": [
        {
          "name": "WordPress 项目安全更新",
          "url": "https://wordpress.org/news/2026/10/wordpress-7-1-4/"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-119977"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 8.1,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-76466",
      "date": "2026-10-22",
      "publishedAt": "2026-10-21T16:14:19.225Z",
      "kev": "2026-11-20",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Cisco Expressway"
      ],
      "level": "critical",
      "badge": "Cisco",
      "aliases": [],
      "title": "Cisco Expressway 系列严重漏洞",
      "summary": "CISA 已将该漏洞列入已知遭利用目录。建议优先核对受影响资产。",
      "impact": "Cisco Expressway Series 的受影响版本。可能导致未经授权的代码执行。",
      "fix": "X15 系列按 Cisco 公告升级至 X15.5.20 或更高修复版本。X14 及更早分支迁移至受支持的修复版本。",
      "sources": [
        {
          "name": "Cisco 安全公告",
          "url": "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-vcs-static-cred-hr7EWZ8t"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-76466"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-109618",
      "date": "2026-10-21",
      "publishedAt": "2026-10-21T13:48:34.845Z",
      "kev": "2026-10-26",
      "category": "runtime",
      "kind": "vulnerability",
      "products": [
        "PHP"
      ],
      "level": "critical",
      "badge": "PHP",
      "aliases": [
        "CVE-2026-109619"
      ],
      "title": "PHP 多分支安全更新",
      "summary": "PHP 已修复两项严重漏洞。CISA 已将两项漏洞列入已知遭利用目录。",
      "impact": "提供 Web 服务且低于 8.2.35、8.3.36、8.4.27 或 8.5.12 等对应修复版本的 PHP 部署。较老分支请联系发行方或迁移至受支持分支。",
      "fix": "使用受支持的 PHP 分支并安装最新安全版本。截至 11 月 19 日，8.2 至 8.5 分支的更新分别为 8.2.36、8.3.37、8.4.28 和 8.5.13。",
      "sources": [
        {
          "name": "PHP 更新日志",
          "url": "https://www.php.net/ChangeLog-8.php"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-109618"
        }
      ],
      "score": null,
      "metric": null
    },
    {
      "id": "CVE-2026-90817",
      "date": "2026-09-20",
      "publishedAt": "2026-09-20T12:05:32.698Z",
      "kev": "2026-11-18",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "REDCap"
      ],
      "level": "critical",
      "badge": "REDCap",
      "aliases": [],
      "title": "REDCap 代码注入严重漏洞",
      "summary": "CISA 已将该漏洞列入已知遭利用目录。建议优先核对受影响资产。",
      "impact": "使用受影响 REDCap 版本的组织。请由 REDCap 管理员核对所用发布分支。",
      "fix": "依据官方 CVE 记录和 REDCap 社区补丁说明，升级至对应分支的 16.0.49、17.3.10、17.4.4 或后续修复版本。",
      "sources": [
        {
          "name": "REDCap 支持社区",
          "url": "https://projectredcap.org/resources/community/"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-90817"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2026-58073",
      "date": "2026-08-04",
      "kev": null,
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Veeam Service Provider Console"
      ],
      "level": "critical",
      "badge": "Veeam",
      "aliases": [
        "CVE-2026-58072"
      ],
      "title": "Veeam 服务商控制台两项严重漏洞出现利用报告",
      "summary": "Veeam 8 月披露两项严重漏洞。加拿大网络安全中心 12 月 2 日更新风险提示，称公开报告显示这两项漏洞正在遭到利用。",
      "impact": "影响 Veeam Service Provider Console 9.2.1.33875 及更早的受影响版本，可能导致代理凭据暴露或管理服务器被控制。",
      "fix": "升级至 9.3.0.35057 或更新受支持的安全构建。排查异常的代理注册和管理活动，发现风险时按厂商指引处置受影响的凭据。",
      "sources": [
        {
          "name": "Veeam 官方安全公告",
          "url": "https://www.veeam.com/kb4893"
        },
        {
          "name": "加拿大网络安全中心风险提示",
          "url": "https://www.cyber.gc.ca/en/alerts-advisories/veeam-security-advisory-av26-777"
        }
      ],
      "score": 9.5,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-61500",
      "date": "2026-07-13",
      "kev": "2026-11-30",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Rejetto HTTP File Server",
        "Rejetto HFS"
      ],
      "level": "critical",
      "badge": "HFS",
      "aliases": [],
      "title": "Rejetto HFS 文件服务严重漏洞已遭利用",
      "summary": "Rejetto HFS 会话签名存在缺陷，可能导致管理员会话被冒用。CISA 于 11 月 30 日将该漏洞列入已知遭利用目录。",
      "impact": "涉及 Rejetto HFS 3.0.0 至 3.2.0，优先核查向公网开放的文件服务。",
      "fix": "升级至 3.2.1 或更新安全版本，检查管理员会话及异常配置。暂不能升级时，将服务限制在受信网络。",
      "sources": [
        {
          "name": "HFS 项目修复发布",
          "url": "https://github.com/rejetto/hfs/releases/tag/v3.2.1"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-61500"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 9.3,
      "metric": "CVSS 4.0"
    },
    {
      "id": "CVE-2026-40217",
      "date": "2026-04-10",
      "publishedAt": "2026-04-10T13:43:23.147Z",
      "kev": "2026-11-18",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "LiteLLM"
      ],
      "level": "high",
      "badge": "LiteLLM",
      "aliases": [],
      "title": "LiteLLM Proxy 隔离绕过漏洞",
      "summary": "CISA 已将该漏洞列入已知遭利用目录。建议优先核对受影响资产。",
      "impact": "LiteLLM Proxy 的受影响构建，涉及自定义防护规则功能。",
      "fix": "优先升级到当前维护的安全版本。项目公告建议至少升级至 1.83.11。",
      "sources": [
        {
          "name": "LiteLLM 项目公告",
          "url": "https://github.com/BerriAI/litellm/security/advisories/GHSA-wxxx-gvqv-xp7p"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2026-40217"
        }
      ],
      "score": 8.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2025-42884",
      "date": "2025-11-11",
      "publishedAt": "2025-11-11T00:14:02.774Z",
      "kev": "2026-11-20",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "SAP NetWeaver"
      ],
      "level": "notice",
      "badge": "SAP",
      "aliases": [],
      "title": "SAP NetWeaver 企业门户漏洞",
      "summary": "CISA 已将该漏洞列入已知遭利用目录。建议优先核对受影响资产。",
      "impact": "SAP NetWeaver Enterprise Portal，涉及 EP-BASIS 7.50 和 EP-RUNTIME 7.50。",
      "fix": "按 SAP 安全说明 3660969 安装适用修复，核对已部署组件和补丁级别。",
      "sources": [
        {
          "name": "SAP 安全公告",
          "url": "https://support.sap.com/en/my-support/knowledge-base/security-notes-news/bulletin-2025.html"
        },
        {
          "name": "SAP 安全说明 3660969",
          "url": "https://me.sap.com/notes/3660969"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2025-42884"
        }
      ],
      "score": 6.5,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2025-41450",
      "date": "2025-03-24",
      "kev": "2026-11-25",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Danfoss AK-SM 800A"
      ],
      "level": "high",
      "badge": "Danfoss",
      "aliases": [],
      "title": "Danfoss 冷链控制器认证漏洞已遭利用",
      "summary": "Danfoss AK-SM 8xxA 系列设备存在认证风险。CISA 于 11 月 25 日将该漏洞列入已知遭利用目录。",
      "impact": "涉及运行低于 4.2 版本固件的 Danfoss AK-SM 8xxA 系列管理设备。",
      "fix": "请运营维护人员按厂商说明安装受支持的最新固件，确保含有 4.2 及后续安全修复，同时将设备管理接口限制在受信网络。",
      "sources": [
        {
          "name": "Danfoss 安全公告",
          "url": "https://www.danfoss.com/en/service-and-support/coordinated-vulnerability-disclosure/danfoss-security-advisories/dsa-2025-03-01/"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2025-41450"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 8.2,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2024-10441",
      "date": "2025-03-19",
      "publishedAt": "2025-03-19T02:09:56.387Z",
      "kev": "2026-11-18",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Synology DSM",
        "BeeStation OS"
      ],
      "level": "critical",
      "badge": "Synology",
      "aliases": [],
      "title": "群晖 DSM 和 BeeStation OS 严重漏洞",
      "summary": "CISA 已将该漏洞列入已知遭利用目录。建议优先核对受影响资产。",
      "impact": "群晖 DSM 和 BeeStation OS 的部分旧构建。不同分支的修复版本不同。",
      "fix": "DSM 7.2.2、7.2.1、7.2 分别升级至 7.2.2-72806-1、7.2.1-69057-6、7.2-64570-4 或更新版本。其他分支按群晖公告核对。BeeStation OS 升级至 1.1-65374 或更新版本。",
      "sources": [
        {
          "name": "群晖 DSM 公告",
          "url": "https://www.synology.com/en-global/security/advisory/Synology_SA_24_20"
        },
        {
          "name": "群晖 BeeStation 公告",
          "url": "https://www.synology.com/en-global/security/advisory/Synology_SA_24_23"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2024-10441"
        }
      ],
      "score": 9.8,
      "metric": "CVSS 3.1"
    },
    {
      "id": "CVE-2023-25915",
      "date": "2023-08-21",
      "kev": "2026-11-25",
      "category": "server",
      "kind": "vulnerability",
      "products": [
        "Danfoss AK-SM 800A"
      ],
      "level": "critical",
      "badge": "Danfoss",
      "aliases": [
        "CVE-2023-25914"
      ],
      "title": "Danfoss 冷链控制器两项旧漏洞已遭利用",
      "summary": "Danfoss AK-SM 800A 存在远程命令执行和文件访问风险。CISA 于 11 月 25 日将公告中的这两项漏洞列入已知遭利用目录。",
      "impact": "涉及运行低于 3.3 版本固件的 Danfoss AK-SM 800A 系列设备。",
      "fix": "请运营维护人员按厂商说明更新到受支持的最新固件，确保含有 3.3 及后续安全修复，同时将设备管理接口限制在受信网络。",
      "sources": [
        {
          "name": "Danfoss 安全公告",
          "url": "https://www.danfoss.com/en/service-and-support/coordinated-vulnerability-disclosure/danfoss-security-advisories/dsa-2023-08-01"
        },
        {
          "name": "CVE 官方记录",
          "url": "https://www.cve.org/CVERecord?id=CVE-2023-25915"
        },
        {
          "name": "CISA KEV",
          "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
        }
      ],
      "score": 9.9,
      "metric": "CVSS 3.1"
    }
  ]
};

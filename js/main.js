const ASSETS = {
  hero: 'assets/images/built_in_pantry.jpg',
  pantry: 'assets/images/stocked_pantry.jpg'
};

const UI = {
  en: {
    brand: 'Smart Inventory',
    course: 'Market Analysis Deck',
    languageLabel: 'Language',
    themeLabel: 'Theme',
    fullscreen: 'Fullscreen',
    previous: 'Previous',
    next: 'Next',
    languages: { en: 'English', vi: 'Tiếng Việt' },
    themes: { light: 'Light', dark: 'Dark', cozy: 'Warm Wood' },
    start: 'Press F for fullscreen • Use ← / → to navigate'
  },
  vi: {
    brand: 'Smart Inventory',
    course: 'Phân tích thị trường',
    languageLabel: 'Ngôn ngữ',
    themeLabel: 'Giao diện',
    fullscreen: 'Toàn màn hình',
    previous: 'Trước',
    next: 'Tiếp',
    languages: { en: 'English', vi: 'Tiếng Việt' },
    themes: { light: 'Sáng', dark: 'Tối', cozy: 'Gỗ ấm' },
    start: 'Nhấn F để toàn màn hình • Dùng ← / → để chuyển slide'
  }
};

const DECK = {
  "en": [
    {
      "type": "cover",
      "marker": "Market thesis",
      "eyebrow": "Market analysis deck",
      "title": "Smart Home Inventory App",
      "subtitle": "A market-focused startup defense for an AI-powered household inventory and expiry tracking system.",
      "tagline": "A daily invisible problem at home can become a scalable family-care and micro-retail platform.",
      "imageLabel": "Built around real home routines",
      "pills": [
        "Market pain",
        "B2C families",
        "Micro-POS",
        "AI adoption",
        "Vietnam-first"
      ]
    },
    {
      "type": "problem",
      "marker": "Market pain",
      "eyebrow": "The problem exists before the app",
      "title": "Families and small shops lose control of what they already own.",
      "subtitle": "The market pain is not only “expired food”. It is the repeated mental effort of remembering stock, dates and shopping needs.",
      "cards": [
        {
          "icon": "🧠",
          "title": "Cognitive load",
          "text": "Households manually remember food, medicine, cosmetics, supplements and dry goods."
        },
        {
          "icon": "🗑️",
          "title": "Silent waste",
          "text": "Stockpiling without visibility turns usable products into expired products."
        },
        {
          "icon": "⌨️",
          "title": "Tracking fatigue",
          "text": "Manual inventory apps fail because busy users do not want to type every item and date."
        }
      ],
      "note": "The market gap starts with behavior: people want control, but not another high-effort tool."
    },
    {
      "type": "why",
      "marker": "Why it matters",
      "eyebrow": "Financial, safety and emotional cost",
      "title": "The cost of forgetting is small each time — but repeated every week.",
      "subtitle": "The problem appears during cooking, fridge checks, medicine use and weekend grocery runs, especially when families buy in bulk.",
      "cards": [
        {
          "icon": "💸",
          "title": "Household waste",
          "text": "Urban families can lose 5–10% of shopping spend through expired or duplicated essentials."
        },
        {
          "icon": "🩺",
          "title": "Health and safety",
          "text": "Expired medicine, supplements and cosmetics create direct household safety concerns."
        },
        {
          "icon": "🏪",
          "title": "Small-store loss",
          "text": "Grocery stores with thin cash flow lose capital when unsold stock expires."
        }
      ],
      "metrics": [
        {
          "value": "Daily",
          "label": "Need to know what is still usable"
        },
        {
          "value": "Weekly",
          "label": "Peak duplicate-buying risk"
        },
        {
          "value": "5–10%",
          "label": "Estimated household shopping loss"
        },
        {
          "value": "B2B",
          "label": "Expiry loss hits store cash flow"
        }
      ]
    },
    {
      "type": "positioning",
      "marker": "Customer segments",
      "eyebrow": "Where demand is strongest",
      "title": "The most attractive users are those with high expiry risk and low patience for manual tracking.",
      "subtitle": "The same core engine can serve households first, then extend into small retail inventory control.",
      "scale": [
        "Low urgency",
        "Routine need",
        "High pain"
      ],
      "segments": [
        {
          "tag": "B2C",
          "title": "Busy families / parents",
          "text": "Manage food, milk, medicine and household spending; want less waste and more safety."
        },
        {
          "tag": "B2C+",
          "title": "Health-conscious users",
          "text": "Track vitamins, supplements, medicine and cosmetics where expiry risk feels more serious."
        },
        {
          "tag": "B2B",
          "title": "Small grocery stores",
          "text": "Need simple date control without adopting a full POS system or extra hardware."
        }
      ]
    },
    {
      "type": "why",
      "marker": "User behavior",
      "eyebrow": "Evidence from interview sheet",
      "title": "Current behavior proves the market needs convenience, not complexity.",
      "subtitle": "The interview-form sheet shows that most people still rely on memory, notes, storage habits or occasional checking — and many have already experienced expired products.",
      "cards": [
        {
          "icon": "📝",
          "title": "Manual by default",
          "text": "10/14 responses mentioned memory, notes, paper, phone notes or storage habits as the current method."
        },
        {
          "icon": "⏳",
          "title": "Expiry still happens",
          "text": "11/14 responses mentioned expired, forgotten or wasted household products."
        },
        {
          "icon": "🔁",
          "title": "Main causes repeat",
          "text": "Forgetting and overbuying were the most repeated causes behind waste."
        }
      ],
      "metrics": [
        {
          "value": "14",
          "label": "collected interview-form responses"
        },
        {
          "value": "10/14",
          "label": "manual or memory-based tracking"
        },
        {
          "value": "11/14",
          "label": "reported expiry or waste cases"
        },
        {
          "value": "13/14",
          "label": "expressed waste, regret or cost concern"
        }
      ]
    },
    {
      "type": "market",
      "marker": "Market opportunity",
      "eyebrow": "Emerging & scaling",
      "title": "The opportunity sits between smart home, grocery planning and micro retail.",
      "subtitle": "Vietnam is a strong entry market because the product connects home automation, everyday shopping, AI assistance and lightweight POS needs.",
      "markets": [
        {
          "title": "Consumer entry market",
          "text": "Households managing dry goods, milk, food, medicine, supplements and cosmetics.",
          "points": [
            "Freemium adoption",
            "Affiliate 2–7%",
            "Shopping-list automation"
          ]
        },
        {
          "title": "Micro-retail expansion",
          "text": "Small shop owners who need expiry control but avoid complex POS systems.",
          "points": [
            "Micro-SaaS pricing",
            "100k–200k/month",
            "Phone-only workflow"
          ]
        }
      ],
      "metrics": [
        {
          "value": "$358M–$692M",
          "label": "Vietnam smart-home market estimate"
        },
        {
          "value": "9.2%",
          "label": "Smart-home CAGR signal"
        },
        {
          "value": "$31B+",
          "label": "E-commerce scale for affiliate path"
        },
        {
          "value": "2 markets",
          "label": "B2C home + B2B micro-store"
        }
      ]
    },
    {
      "type": "comparison",
      "marker": "Competitor gap",
      "eyebrow": "Alternatives do not fully solve adoption",
      "title": "Existing solutions either cost no money but fail silently, or cost money but feel too heavy.",
      "subtitle": "The whitespace is a simple, Vietnamese-localized, AI-assisted tool that removes the biggest barrier: data entry.",
      "rows": [
        [
          "Memory / paper notes",
          "Free and familiar, but easy to forget or lose",
          "Keeps reminders and shopping actions automatic"
        ],
        [
          "Phone notes / Excel",
          "Flexible but still manual and hard to maintain",
          "Turns scan + voice into structured inventory"
        ],
        [
          "Grocery list apps",
          "Good for buying, weak for expiry lifecycle",
          "Connects inventory, expiry and rebuy timing"
        ],
        [
          "International inventory apps",
          "$2–$5/month, manual entry, weak Vietnamese localization",
          "Vietnamese speech/date understanding by design"
        ],
        [
          "Traditional POS",
          "150k–300k/month and too complex for small shops",
          "Micro-POS on one smartphone"
        ]
      ]
    },
    {
      "type": "solution",
      "marker": "Product-market fit",
      "eyebrow": "Solution as response to market gap",
      "title": "The product is designed around the reason users abandon existing tools: input friction.",
      "subtitle": "Every feature maps directly to a market pain found in the problem analysis and interviews.",
      "features": [
        {
          "icon": "📷",
          "title": "AI Vision scan",
          "text": "Solves the “I do not want to type product names” barrier."
        },
        {
          "icon": "🎙️",
          "title": "AI Voice input",
          "text": "Lets users add dates naturally while unpacking groceries."
        },
        {
          "icon": "🔔",
          "title": "Expiry reminders",
          "text": "Targets the repeated forgetting and late discovery problem."
        },
        {
          "icon": "🛒",
          "title": "Shopping list",
          "text": "Reduces duplicate buying and supports weekly planning."
        },
        {
          "icon": "🏪",
          "title": "Micro-POS mode",
          "text": "Extends the same inventory logic to small grocery stores."
        }
      ]
    },
    {
      "type": "difference",
      "marker": "Positioning",
      "eyebrow": "Differentiation that matters commercially",
      "title": "Smart Inventory wins by being easier, more local and more expandable.",
      "subtitle": "The strongest position is not “another inventory app”, but a Vietnam-first household automation layer that can grow into micro retail.",
      "features": [
        {
          "icon": "✍️",
          "title": "Zero Text-Entry",
          "text": "Scan + voice reduces input time from 30–60 seconds to 3–5 seconds per item."
        },
        {
          "icon": "🇻🇳",
          "title": "Vietnamese localization",
          "text": "Understands local phrases such as “cuối tháng này” or “nửa năm nữa”."
        },
        {
          "icon": "👤",
          "title": "Human-in-the-loop trust",
          "text": "AI suggests, users confirm; accuracy risk becomes manageable."
        },
        {
          "icon": "🧩",
          "title": "Unified B2C/B2B engine",
          "text": "One architecture can serve homes first and small shops next."
        }
      ],
      "photoLabel": "Warm UX + practical market fit"
    },
    {
      "type": "validation",
      "marker": "Validation",
      "eyebrow": "Customer and expert insights",
      "title": "Validation points to a clear MVP: expiry reminders with near-zero input effort.",
      "subtitle": "The interview findings and expert feedback both support a narrow first wedge before deeper inventory and retail expansion.",
      "bigNumber": "14",
      "bigLabel": "interview-form responses analyzed",
      "insights": [
        {
          "title": "Pain is real",
          "text": "Most respondents had seen products expire or go to waste, especially food, medicine, cosmetics and supplements."
        },
        {
          "title": "Manual tools are fragile",
          "text": "Memory, notes, paper and Excel do not create automatic reminders."
        },
        {
          "title": "Health products matter",
          "text": "Food and medicine were the most mentioned categories for expiry concern."
        },
        {
          "title": "Adoption depends on simplicity",
          "text": "Users see reminders as useful, but reject tools that require heavy input."
        },
        {
          "title": "Expert advice",
          "text": "Start with families with children, frequent medicine users, and expiry reminders before broader stock management."
        }
      ]
    },
    {
      "type": "strategy",
      "marker": "Business potential",
      "eyebrow": "Go-to-market and scalability",
      "title": "The business can grow from a household habit into commerce and micro-SaaS revenue.",
      "subtitle": "A focused MVP creates data and usage frequency; then monetization can expand without changing the core inventory engine.",
      "strategies": [
        {
          "tag": "B2C",
          "title": "Freemium app",
          "text": "Start with free expiry tracking and limited items to build household adoption."
        },
        {
          "tag": "Premium",
          "title": "Family sync",
          "text": "Charge for shared inventory, multi-device reminders and household collaboration."
        },
        {
          "tag": "Commerce",
          "title": "Affiliate rebuy",
          "text": "Suggest Shopee, GrabMart or supermarket options when items run out."
        },
        {
          "tag": "B2B",
          "title": "Micro-SaaS",
          "text": "Offer small grocery stores a 100k–200k/month smartphone-based expiry workflow."
        },
        {
          "tag": "Partners",
          "title": "Retail ecosystem",
          "text": "Partner with groceries, supermarkets and smart-home brands for acquisition."
        },
        {
          "tag": "Defense",
          "title": "Risk mitigation",
          "text": "Control API cost, AI accuracy and user laziness through limits, confirmation and predictive reminders."
        }
      ]
    },
    {
      "type": "closing",
      "marker": "Market vision",
      "eyebrow": "Final thesis",
      "title": "This is not just an inventory app — it is a market wedge into smarter household management.",
      "subtitle": "Smart Inventory turns a daily invisible problem into an automated habit, then expands from family care to shopping commerce and micro retail operations.",
      "quote": "The winning market opportunity is the one that makes responsible household management feel effortless.",
      "pillars": [
        {
          "title": "Clear pain",
          "text": "Waste, safety risk and forgotten stock appear in daily home routines."
        },
        {
          "title": "Clear adoption logic",
          "text": "AI scan + voice solves the main reason users abandon manual tools."
        },
        {
          "title": "Clear growth path",
          "text": "B2C adoption, affiliate commerce and B2B Micro-POS grow from the same engine."
        }
      ]
    }
  ],
  "vi": [
    {
      "type": "cover",
      "marker": "Luận điểm thị trường",
      "eyebrow": "Bài thuyết trình phân tích thị trường",
      "title": "Smart Home Inventory App",
      "subtitle": "Bài defense startup tập trung vào thị trường cho ứng dụng AI quản lý đồ dùng gia đình và hạn sử dụng.",
      "tagline": "Một vấn đề vô hình hằng ngày trong gia đình có thể trở thành nền tảng chăm sóc gia đình và bán lẻ siêu nhỏ.",
      "imageLabel": "Xây quanh thói quen sinh hoạt thật",
      "pills": [
        "Nỗi đau thị trường",
        "Gia đình B2C",
        "Micro-POS",
        "Ứng dụng AI",
        "Vietnam-first"
      ]
    },
    {
      "type": "problem",
      "marker": "Nỗi đau thị trường",
      "eyebrow": "Vấn đề tồn tại trước sản phẩm",
      "title": "Gia đình và tiệm nhỏ mất kiểm soát với những thứ mình đã có.",
      "subtitle": "Nỗi đau thị trường không chỉ là “đồ hết hạn”. Đó là việc phải liên tục nhớ tồn kho, hạn dùng và nhu cầu mua sắm.",
      "cards": [
        {
          "icon": "🧠",
          "title": "Gánh nặng nhận thức",
          "text": "Gia đình phải tự nhớ thực phẩm, thuốc, mỹ phẩm, thực phẩm chức năng và đồ khô."
        },
        {
          "icon": "🗑️",
          "title": "Lãng phí thầm lặng",
          "text": "Tích trữ mà không nhìn thấy tồn kho khiến đồ còn dùng được thành đồ hết hạn."
        },
        {
          "icon": "⌨️",
          "title": "Mệt vì nhập liệu",
          "text": "App quản lý kho thủ công thất bại vì người bận rộn không muốn gõ từng món và hạn dùng."
        }
      ],
      "note": "Khoảng trống thị trường bắt đầu từ hành vi: người dùng muốn kiểm soát, nhưng không muốn thêm một công cụ tốn công."
    },
    {
      "type": "why",
      "marker": "Vì sao quan trọng",
      "eyebrow": "Chi phí tài chính, an toàn và cảm xúc",
      "title": "Cái giá của việc quên có vẻ nhỏ từng lần — nhưng lặp lại mỗi tuần.",
      "subtitle": "Vấn đề xuất hiện khi nấu ăn, mở tủ lạnh, dùng thuốc và đi chợ cuối tuần, nhất là khi gia đình mua tích trữ.",
      "cards": [
        {
          "icon": "💸",
          "title": "Lãng phí gia đình",
          "text": "Gia đình đô thị có thể mất 5–10% chi tiêu mua sắm vì đồ hết hạn hoặc mua trùng."
        },
        {
          "icon": "🩺",
          "title": "Sức khỏe và an toàn",
          "text": "Thuốc, thực phẩm chức năng và mỹ phẩm hết hạn tạo rủi ro trực tiếp trong gia đình."
        },
        {
          "icon": "🏪",
          "title": "Tổn thất tiệm nhỏ",
          "text": "Tiệm tạp hóa có dòng vốn mỏng chịu lỗ khi hàng tồn không bán kịp và hết hạn."
        }
      ],
      "metrics": [
        {
          "value": "Hằng ngày",
          "label": "Cần biết món nào còn dùng được"
        },
        {
          "value": "Hằng tuần",
          "label": "Rủi ro mua trùng tăng cao"
        },
        {
          "value": "5–10%",
          "label": "Ước tính thất thoát chi tiêu"
        },
        {
          "value": "B2B",
          "label": "Hết hạn ảnh hưởng dòng tiền cửa hàng"
        }
      ]
    },
    {
      "type": "positioning",
      "marker": "Phân khúc khách hàng",
      "eyebrow": "Nơi nhu cầu mạnh nhất",
      "title": "Nhóm hấp dẫn nhất là người có rủi ro hết hạn cao và ít kiên nhẫn với thao tác thủ công.",
      "subtitle": "Cùng một engine lõi có thể bắt đầu từ gia đình, sau đó mở rộng sang quản lý date cho tiệm nhỏ.",
      "scale": [
        "Ít cấp thiết",
        "Nhu cầu lặp lại",
        "Nỗi đau cao"
      ],
      "segments": [
        {
          "tag": "B2C",
          "title": "Gia đình bận rộn / phụ huynh",
          "text": "Quản lý thực phẩm, sữa, thuốc và chi tiêu gia đình; muốn giảm lãng phí và tăng an toàn."
        },
        {
          "tag": "B2C+",
          "title": "Người quan tâm sức khỏe",
          "text": "Theo dõi vitamin, thực phẩm chức năng, thuốc và mỹ phẩm vì rủi ro hết hạn nghiêm trọng hơn."
        },
        {
          "tag": "B2B",
          "title": "Tiệm tạp hóa nhỏ",
          "text": "Cần kiểm soát date đơn giản, không muốn dùng POS phức tạp hoặc mua thêm phần cứng."
        }
      ]
    },
    {
      "type": "why",
      "marker": "Hành vi người dùng",
      "eyebrow": "Dữ liệu từ sheet phỏng vấn",
      "title": "Hành vi hiện tại cho thấy thị trường cần sự tiện lợi, không cần thêm phức tạp.",
      "subtitle": "Sheet phỏng vấn cho thấy đa số vẫn dựa vào trí nhớ, ghi chú, thói quen cất đồ hoặc thỉnh thoảng kiểm tra — và nhiều người đã gặp đồ hết hạn.",
      "cards": [
        {
          "icon": "📝",
          "title": "Mặc định là thủ công",
          "text": "10/14 câu trả lời nhắc đến trí nhớ, ghi chú, giấy, note điện thoại hoặc thói quen cất đồ."
        },
        {
          "icon": "⏳",
          "title": "Hết hạn vẫn xảy ra",
          "text": "11/14 câu trả lời nhắc đến sản phẩm bị hết hạn, bị quên hoặc phải bỏ đi."
        },
        {
          "icon": "🔁",
          "title": "Nguyên nhân lặp lại",
          "text": "Quên và mua quá nhiều là hai nguyên nhân xuất hiện nhiều nhất phía sau lãng phí."
        }
      ],
      "metrics": [
        {
          "value": "14",
          "label": "phản hồi phỏng vấn đã thu thập"
        },
        {
          "value": "10/14",
          "label": "quản lý bằng trí nhớ hoặc thủ công"
        },
        {
          "value": "11/14",
          "label": "gặp hết hạn hoặc lãng phí"
        },
        {
          "value": "13/14",
          "label": "có cảm giác tiếc, phí hoặc lo chi phí"
        }
      ]
    },
    {
      "type": "market",
      "marker": "Cơ hội thị trường",
      "eyebrow": "Đang phát triển mạnh",
      "title": "Cơ hội nằm giữa smart home, lập kế hoạch mua sắm và bán lẻ siêu nhỏ.",
      "subtitle": "Việt Nam là thị trường vào phù hợp vì sản phẩm kết nối tự động hóa gia đình, mua sắm hằng ngày, AI assistant và nhu cầu POS gọn nhẹ.",
      "markets": [
        {
          "title": "Thị trường người dùng gia đình",
          "text": "Gia đình quản lý đồ khô, sữa, thực phẩm, thuốc, thực phẩm chức năng và mỹ phẩm.",
          "points": [
            "Freemium để mở rộng",
            "Affiliate 2–7%",
            "Tự động hóa danh sách mua sắm"
          ]
        },
        {
          "title": "Mở rộng sang tiệm nhỏ",
          "text": "Chủ tiệm nhỏ cần kiểm soát hạn dùng nhưng ngại hệ thống POS phức tạp.",
          "points": [
            "Micro-SaaS",
            "100k–200k/tháng",
            "Chỉ cần điện thoại"
          ]
        }
      ],
      "metrics": [
        {
          "value": "$358M–$692M",
          "label": "ước tính smart home Việt Nam"
        },
        {
          "value": "9.2%",
          "label": "tín hiệu CAGR smart home"
        },
        {
          "value": "$31B+",
          "label": "quy mô TMĐT cho affiliate"
        },
        {
          "value": "2 thị trường",
          "label": "B2C gia đình + B2B tiệm nhỏ"
        }
      ]
    },
    {
      "type": "comparison",
      "marker": "Khoảng trống đối thủ",
      "eyebrow": "Giải pháp hiện tại chưa giải quyết được adoption",
      "title": "Giải pháp hiện tại hoặc miễn phí nhưng dễ thất bại, hoặc có phí nhưng quá nặng.",
      "subtitle": "Khoảng trống là một công cụ đơn giản, bản địa hóa tiếng Việt, có AI hỗ trợ và loại bỏ rào cản lớn nhất: nhập liệu.",
      "rows": [
        [
          "Trí nhớ / ghi chú giấy",
          "Miễn phí và quen thuộc, nhưng dễ quên hoặc thất lạc",
          "Tự động nhắc hạn và gợi ý hành động mua lại"
        ],
        [
          "Ghi chú điện thoại / Excel",
          "Linh hoạt nhưng vẫn thủ công và khó duy trì",
          "Biến quét + nói thành dữ liệu tồn kho có cấu trúc"
        ],
        [
          "App danh sách mua sắm",
          "Hỗ trợ mua hàng, nhưng yếu về vòng đời hạn sử dụng",
          "Kết nối tồn kho, hạn dùng và thời điểm mua lại"
        ],
        [
          "App quản lý kho quốc tế",
          "$2–$5/tháng, nhập tay, yếu bản địa hóa tiếng Việt",
          "Thiết kế từ đầu cho giọng nói và ngày tháng tiếng Việt"
        ],
        [
          "POS truyền thống",
          "150k–300k/tháng và quá phức tạp với tiệm nhỏ",
          "Micro-POS trên một chiếc smartphone"
        ]
      ]
    },
    {
      "type": "solution",
      "marker": "Product-market fit",
      "eyebrow": "Giải pháp trả lời khoảng trống thị trường",
      "title": "Sản phẩm được thiết kế quanh lý do người dùng bỏ app hiện tại: ma sát nhập liệu.",
      "subtitle": "Mỗi tính năng đều gắn trực tiếp với nỗi đau thị trường được ghi nhận trong phân tích vấn đề và phỏng vấn.",
      "features": [
        {
          "icon": "📷",
          "title": "Quét bằng AI Vision",
          "text": "Giải quyết rào cản “không muốn gõ tên sản phẩm”."
        },
        {
          "icon": "🎙️",
          "title": "Nhập bằng AI Voice",
          "text": "Cho phép thêm hạn dùng tự nhiên khi đang cất đồ."
        },
        {
          "icon": "🔔",
          "title": "Nhắc hạn sử dụng",
          "text": "Đánh vào vấn đề quên và phát hiện quá muộn."
        },
        {
          "icon": "🛒",
          "title": "Danh sách mua sắm",
          "text": "Giảm mua trùng và hỗ trợ lập kế hoạch đi chợ cuối tuần."
        },
        {
          "icon": "🏪",
          "title": "Chế độ Micro-POS",
          "text": "Mở rộng logic tồn kho cho tiệm tạp hóa nhỏ."
        }
      ]
    },
    {
      "type": "difference",
      "marker": "Định vị",
      "eyebrow": "Khác biệt có ý nghĩa thương mại",
      "title": "Smart Inventory thắng nhờ dễ hơn, bản địa hơn và dễ mở rộng hơn.",
      "subtitle": "Vị trí mạnh nhất không phải “một app tồn kho nữa”, mà là lớp tự động hóa gia đình Vietnam-first có thể mở rộng sang bán lẻ nhỏ.",
      "features": [
        {
          "icon": "✍️",
          "title": "Không cần gõ thủ công",
          "text": "Quét + nói giảm thời gian nhập từ 30–60 giây xuống 3–5 giây mỗi món."
        },
        {
          "icon": "🇻🇳",
          "title": "Bản địa hóa tiếng Việt",
          "text": "Hiểu cách nói như “cuối tháng này” hoặc “nửa năm nữa”."
        },
        {
          "icon": "👤",
          "title": "Xác nhận bởi con người",
          "text": "AI gợi ý, người dùng xác nhận; rủi ro nhận sai trở nên kiểm soát được."
        },
        {
          "icon": "🧩",
          "title": "Một engine cho B2C/B2B",
          "text": "Một kiến trúc có thể phục vụ gia đình trước và tiệm nhỏ sau."
        }
      ],
      "photoLabel": "UX ấm áp + market fit thực tế"
    },
    {
      "type": "validation",
      "marker": "Kiểm chứng",
      "eyebrow": "Insight khách hàng và chuyên gia",
      "title": "Kiểm chứng chỉ ra MVP rõ ràng: nhắc hạn với công sức nhập liệu gần bằng 0.",
      "subtitle": "Kết quả phỏng vấn và phản hồi chuyên gia đều ủng hộ một điểm vào hẹp trước khi mở rộng sang quản lý kho sâu hơn.",
      "bigNumber": "14",
      "bigLabel": "phản hồi phỏng vấn được phân tích",
      "insights": [
        {
          "title": "Nỗi đau có thật",
          "text": "Đa số từng gặp đồ hết hạn hoặc lãng phí, đặc biệt là thực phẩm, thuốc, mỹ phẩm và TPCN."
        },
        {
          "title": "Công cụ thủ công rất mong manh",
          "text": "Trí nhớ, ghi chú, giấy và Excel không tạo được cảnh báo tự động."
        },
        {
          "title": "Sản phẩm liên quan sức khỏe quan trọng",
          "text": "Thực phẩm và thuốc là các nhóm được nhắc nhiều nhất khi nói về hạn sử dụng."
        },
        {
          "title": "Adoption phụ thuộc vào sự đơn giản",
          "text": "Người dùng thấy nhắc hạn hữu ích, nhưng sẽ từ chối nếu nhập liệu quá nhiều."
        },
        {
          "title": "Gợi ý chuyên gia",
          "text": "Nên bắt đầu với gia đình có con nhỏ, người dùng thuốc thường xuyên và tính năng nhắc hạn."
        }
      ]
    },
    {
      "type": "strategy",
      "marker": "Tiềm năng kinh doanh",
      "eyebrow": "Go-to-market và khả năng mở rộng",
      "title": "Mô hình có thể đi từ thói quen gia đình sang commerce và doanh thu micro-SaaS.",
      "subtitle": "MVP tập trung tạo tần suất sử dụng; sau đó monetization mở rộng mà không cần đổi engine lõi.",
      "strategies": [
        {
          "tag": "B2C",
          "title": "Freemium app",
          "text": "Bắt đầu với nhắc hạn miễn phí và giới hạn số item để mở rộng adoption."
        },
        {
          "tag": "Premium",
          "title": "Family sync",
          "text": "Thu phí cho đồng bộ gia đình, nhiều thiết bị và nhắc chung."
        },
        {
          "tag": "Commerce",
          "title": "Affiliate mua lại",
          "text": "Gợi ý Shopee, GrabMart hoặc siêu thị khi sản phẩm đã hết."
        },
        {
          "tag": "B2B",
          "title": "Micro-SaaS",
          "text": "Cung cấp luồng quản lý date bằng smartphone cho tiệm nhỏ với 100k–200k/tháng."
        },
        {
          "tag": "Đối tác",
          "title": "Hệ sinh thái bán lẻ",
          "text": "Hợp tác cửa hàng, siêu thị và thương hiệu smart home để tăng trưởng."
        },
        {
          "tag": "Defense",
          "title": "Giảm rủi ro",
          "text": "Kiểm soát chi phí API, độ chính xác AI và thói quen lười cập nhật."
        }
      ]
    },
    {
      "type": "closing",
      "marker": "Tầm nhìn thị trường",
      "eyebrow": "Luận điểm cuối",
      "title": "Đây không chỉ là app tồn kho — mà là cửa vào thị trường quản lý gia đình thông minh hơn.",
      "subtitle": "Smart Inventory biến một vấn đề vô hình hằng ngày thành thói quen tự động, rồi mở rộng từ chăm sóc gia đình sang commerce và vận hành tiệm nhỏ.",
      "quote": "Cơ hội thị trường thắng cuộc là cơ hội khiến việc quản lý gia đình có trách nhiệm trở nên nhẹ nhàng.",
      "pillars": [
        {
          "title": "Nỗi đau rõ",
          "text": "Lãng phí, rủi ro sức khỏe và đồ bị quên xuất hiện trong thói quen gia đình hằng ngày."
        },
        {
          "title": "Logic adoption rõ",
          "text": "AI scan + voice xử lý lý do lớn nhất khiến người dùng bỏ công cụ thủ công."
        },
        {
          "title": "Đường tăng trưởng rõ",
          "text": "B2C, affiliate commerce và Micro-POS cùng phát triển từ một engine lõi."
        }
      ]
    }
  ]
};

const state = {
  lang: localStorage.getItem('shi_lang') || 'en',
  theme: localStorage.getItem('shi_theme') || 'light',
  index: Number(localStorage.getItem('shi_slide') || 0)
};

const slideEl = document.getElementById('slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const currentSlideEl = document.getElementById('currentSlide');
const totalSlidesEl = document.getElementById('totalSlides');
const progressBar = document.getElementById('progressBar');
const slideIndicator = document.getElementById('slideIndicator');
const languageSelect = document.getElementById('languageSelect');
const themeSelect = document.getElementById('themeSelect');
const fullscreenBtn = document.getElementById('fullscreenBtn');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function renderTextList(items, className = 'pill') {
  return items.map(item => `<span class="${className}">${escapeHtml(item)}</span>`).join('');
}

function renderIntro(slide, small = false) {
  return `
    <span class="eyebrow">${escapeHtml(slide.eyebrow)}</span>
    <h1 class="slide-title${small ? ' small' : ''}">${escapeHtml(slide.title)}</h1>
    <p class="slide-subtitle">${escapeHtml(slide.subtitle)}</p>
  `;
}

function renderCards(cards, cols = 3) {
  return `
    <div class="card-grid cols-${cols}">
      ${cards.map(card => `
        <section class="info-card">
          <span class="icon" aria-hidden="true">${card.icon}</span>
          <h3>${escapeHtml(card.title)}</h3>
          <p>${escapeHtml(card.text)}</p>
        </section>
      `).join('')}
    </div>
  `;
}

function renderMetrics(metrics) {
  return `
    <div class="stat-strip">
      ${metrics.map(metric => `
        <div class="metric-card">
          <span class="metric-value">${escapeHtml(metric.value)}</span>
          <h3>${escapeHtml(metric.label)}</h3>
        </div>
      `).join('')}
    </div>
  `;
}

const renderers = {
  cover(slide) {
    return `
      <div class="slide-content hero-grid">
        <section class="hero-copy">
          ${renderIntro(slide)}
          <p class="vision-quote">${escapeHtml(slide.tagline)}</p>
          <div class="pill-row">${renderTextList(slide.pills)}</div>
          <p class="flow-note">${escapeHtml(UI[state.lang].start)}</p>
        </section>
        <figure class="hero-image">
          <img src="${ASSETS.hero}" alt="Warm home pantry filled with groceries" />
          <figcaption class="photo-label">${escapeHtml(slide.imageLabel)}</figcaption>
        </figure>
      </div>
    `;
  },
  problem(slide) {
    return `
      <div class="slide-content">
        ${renderIntro(slide, true)}
        ${renderCards(slide.cards, 3)}
        <p class="flow-note">${escapeHtml(slide.note)}</p>
      </div>
    `;
  },
  why(slide) {
    return `
      <div class="slide-content">
        ${renderIntro(slide, true)}
        ${renderCards(slide.cards, 3)}
        ${renderMetrics(slide.metrics)}
      </div>
    `;
  },
  positioning(slide) {
    return `
      <div class="slide-content">
        ${renderIntro(slide, true)}
        <div class="positioning-map">
          <section class="scale-card" aria-label="Candy vitamin painkiller scale">
            <h3>${escapeHtml(slide.scale.join(' → '))}</h3>
            <div class="scale-axis" aria-hidden="true"></div>
            <div class="scale-labels">${slide.scale.map(label => `<span>${escapeHtml(label)}</span>`).join('')}</div>
          </section>
          <div class="segment-list">
            ${slide.segments.map(segment => `
              <section class="segment-pill">
                <span class="segment-tag">${escapeHtml(segment.tag)}</span>
                <div>
                  <h3>${escapeHtml(segment.title)}</h3>
                  <p>${escapeHtml(segment.text)}</p>
                </div>
              </section>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },
  solution(slide) {
    return `
      <div class="slide-content solution-layout">
        <section class="solution-copy">
          ${renderIntro(slide, true)}
          <div class="solution-feature-grid">
            ${slide.features.map(card => `
              <section class="info-card">
                <span class="icon" aria-hidden="true">${card.icon}</span>
                <h3>${escapeHtml(card.title)}</h3>
                <p>${escapeHtml(card.text)}</p>
              </section>
            `).join('')}
          </div>
        </section>
        <aside class="phone-wrap" aria-label="Mobile app mockup">
          <div class="phone-mockup">
            <div class="phone-screen">
              <div class="phone-header">Smart Inventory</div>
              <div class="scan-box" aria-hidden="true">⌕</div>
              <div class="phone-list">
                <div class="phone-item"><strong>Milk</strong><span>Expires in 5 days</span></div>
                <div class="phone-item"><strong>Vitamins</strong><span>Reminder in 30 days</span></div>
                <div class="phone-item"><strong>Rice</strong><span>Rebuy suggested</span></div>
              </div>
              <span class="phone-badge">Scan + Voice</span>
            </div>
          </div>
        </aside>
      </div>
    `;
  },
  flow(slide) {
    return `
      <div class="slide-content">
        ${renderIntro(slide, true)}
        <div class="flow-grid">
          ${slide.steps.map((step, i) => `
            <section class="flow-step">
              <span class="flow-number">${i + 1}</span>
              <span class="flow-icon" aria-hidden="true">${step.icon}</span>
              <h3>${escapeHtml(step.title)}</h3>
              <p>${escapeHtml(step.text)}</p>
            </section>
          `).join('')}
        </div>
        <p class="flow-note">${escapeHtml(slide.note)}</p>
      </div>
    `;
  },
  difference(slide) {
    return `
      <div class="slide-content diff-layout">
        <section>
          ${renderIntro(slide, true)}
          <div class="feature-list">
            ${slide.features.map(feature => `
              <section class="feature-row">
                <span class="feature-icon" aria-hidden="true">${feature.icon}</span>
                <div>
                  <h3>${escapeHtml(feature.title)}</h3>
                  <p>${escapeHtml(feature.text)}</p>
                </div>
              </section>
            `).join('')}
          </div>
        </section>
        <figure class="soft-photo">
          <img src="${ASSETS.pantry}" alt="Organized household pantry with stored food" />
          <figcaption class="photo-label">${escapeHtml(slide.photoLabel)}</figcaption>
        </figure>
      </div>
    `;
  },
  comparison(slide) {
    const headers = state.lang === 'vi'
      ? ['Tiêu chí', 'Cách hiện tại / Đối thủ', 'Smart Inventory']
      : ['Criteria', 'Current / Competitors', 'Smart Inventory'];
    return `
      <div class="slide-content">
        ${renderIntro(slide, true)}
        <table class="comparison-table">
          <thead>
            <tr>${headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${slide.rows.map(row => `<tr>${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
  },
  market(slide) {
    return `
      <div class="slide-content">
        ${renderIntro(slide, true)}
        <div class="market-layout">
          ${slide.markets.map(market => `
            <section class="market-card">
              <h3>${escapeHtml(market.title)}</h3>
              <p>${escapeHtml(market.text)}</p>
              <div class="market-points">
                ${market.points.map(point => `<span><span aria-hidden="true">✓</span>${escapeHtml(point)}</span>`).join('')}
              </div>
            </section>
          `).join('')}
        </div>
        ${renderMetrics(slide.metrics)}
      </div>
    `;
  },
  validation(slide) {
    return `
      <div class="slide-content">
        ${renderIntro(slide, true)}
        <div class="insights-board">
          <section class="interview-card">
            <span class="big-number">${escapeHtml(slide.bigNumber)}</span>
            <h3>${escapeHtml(slide.bigLabel)}</h3>
            <p>${state.lang === 'vi'
              ? 'Insight nhất quán: người dùng muốn được nhắc, nhưng không muốn nhập liệu nhiều.'
              : 'Consistent insight: users want reminders, but they do not want heavy data entry.'}</p>
          </section>
          <div class="insight-list">
            ${slide.insights.map(item => `
              <section class="insight-item">
                <strong>${escapeHtml(item.title)}</strong>
                <span>${escapeHtml(item.text)}</span>
              </section>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },
  strategy(slide) {
    return `
      <div class="slide-content">
        ${renderIntro(slide, true)}
        <div class="strategy-grid">
          ${slide.strategies.map(strategy => `
            <section class="challenge-card">
              <span class="challenge-tag">${escapeHtml(strategy.tag)}</span>
              <h3>${escapeHtml(strategy.title)}</h3>
              <p>${escapeHtml(strategy.text)}</p>
            </section>
          `).join('')}
        </div>
      </div>
    `;
  },
  closing(slide) {
    return `
      <div class="slide-content closing-layout">
        <section>
          ${renderIntro(slide)}
          <p class="vision-quote">${escapeHtml(slide.quote)}</p>
        </section>
        <aside class="closing-stack">
          ${slide.pillars.map(pillar => `
            <section class="closing-pill">
              ${escapeHtml(pillar.title)}
              <span>${escapeHtml(pillar.text)}</span>
            </section>
          `).join('')}
        </aside>
      </div>
    `;
  }
};

function populateSelects() {
  languageSelect.innerHTML = Object.entries(UI[state.lang].languages)
    .map(([value, label]) => `<option value="${value}">${escapeHtml(label)}</option>`)
    .join('');
  languageSelect.value = state.lang;

  themeSelect.innerHTML = Object.entries(UI[state.lang].themes)
    .map(([value, label]) => `<option value="${value}">${escapeHtml(label)}</option>`)
    .join('');
  themeSelect.value = state.theme;
}

function updateUiLabels() {
  const labels = UI[state.lang];
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-ui]').forEach(node => {
    const key = node.getAttribute('data-ui');
    if (labels[key]) node.textContent = labels[key];
  });
  prevBtn.setAttribute('aria-label', labels.previous);
  nextBtn.setAttribute('aria-label', labels.next);
  fullscreenBtn.setAttribute('aria-label', labels.fullscreen);
}

function applyTheme() {
  document.body.dataset.theme = state.theme;
  localStorage.setItem('shi_theme', state.theme);
}

function clampSlideIndex() {
  const total = DECK[state.lang].length;
  state.index = Math.min(Math.max(state.index, 0), total - 1);
}

function renderSlide(animate = true) {
  clampSlideIndex();
  const slides = DECK[state.lang];
  const slide = slides[state.index];
  const render = renderers[slide.type];

  if (animate) slideEl.classList.add('is-changing');
  window.setTimeout(() => {
    slideEl.innerHTML = render(slide);
    slideEl.setAttribute('aria-label', `${slide.marker} ${state.index + 1} of ${slides.length}`);
    currentSlideEl.textContent = String(state.index + 1);
    totalSlidesEl.textContent = String(slides.length);
    slideIndicator.textContent = slide.marker;
    progressBar.style.width = `${((state.index + 1) / slides.length) * 100}%`;
    prevBtn.disabled = state.index === 0;
    nextBtn.disabled = state.index === slides.length - 1;
    localStorage.setItem('shi_slide', String(state.index));
    slideEl.classList.remove('is-changing');
  }, animate ? 170 : 0);
}

function goToSlide(index) {
  if (index === state.index) return;
  state.index = index;
  renderSlide(true);
}

function nextSlide() {
  if (state.index < DECK[state.lang].length - 1) goToSlide(state.index + 1);
}

function prevSlide() {
  if (state.index > 0) goToSlide(state.index - 1);
}

async function toggleFullscreen() {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch (error) {
    console.warn('Fullscreen unavailable:', error);
  }
}

function bindEvents() {
  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);
  fullscreenBtn.addEventListener('click', toggleFullscreen);

  languageSelect.addEventListener('change', event => {
    state.lang = event.target.value;
    localStorage.setItem('shi_lang', state.lang);
    populateSelects();
    updateUiLabels();
    renderSlide(false);
  });

  themeSelect.addEventListener('change', event => {
    state.theme = event.target.value;
    applyTheme();
  });

  document.addEventListener('keydown', event => {
    const tag = document.activeElement?.tagName?.toLowerCase();
    if (tag === 'select' || tag === 'input' || tag === 'textarea') return;
    if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') {
      event.preventDefault();
      nextSlide();
    }
    if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      prevSlide();
    }
    if (event.key.toLowerCase() === 'f') {
      event.preventDefault();
      toggleFullscreen();
    }
    if (/^[0-9]$/.test(event.key)) {
      const num = Number(event.key);
      if (num > 0 && num <= DECK[state.lang].length) goToSlide(num - 1);
    }
  });

  document.addEventListener('fullscreenchange', () => {
    document.body.classList.toggle('is-fullscreen', Boolean(document.fullscreenElement));
  });
}

function init() {
  if (!DECK[state.lang]) state.lang = 'en';
  if (!['light', 'dark', 'cozy'].includes(state.theme)) state.theme = 'light';
  applyTheme();
  populateSelects();
  updateUiLabels();
  bindEvents();
  renderSlide(false);
}

init();

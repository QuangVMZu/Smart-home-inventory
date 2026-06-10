const ASSETS = {
  hero: 'assets/images/built_in_pantry.jpg',
  pantry: 'assets/images/stocked_pantry.jpg'
};

const UI = {
  en: {
    brand: 'Smart Inventory',
    course: 'Startup Defense Deck',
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
    course: 'Bài thuyết trình Startup',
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
  en: [
    {
      type: 'cover',
      marker: 'Cover',
      eyebrow: 'AI-powered home care',
      title: 'Smart Home Inventory App',
      subtitle: 'A warm, hands-free household inventory and expiration tracking system for families and small grocery stores.',
      tagline: 'Know what you have. Use it before it expires. Rebuy only when needed.',
      imageLabel: 'Designed around real home routines',
      pills: ['AI Vision', 'AI Voice', 'Expiry Alerts', 'Shopping List', 'Micro-POS']
    },
    {
      type: 'problem',
      marker: 'The problem',
      eyebrow: 'Everyday friction',
      title: 'The real issue is not storage. It is remembering.',
      subtitle: 'Modern families buy more, store more, and forget more. Existing inventory tools fail because they ask busy people to type too much.',
      cards: [
        { icon: '🧠', title: 'Cognitive load', text: 'Families must remember the lifecycle of food, medicine, cosmetics and dry goods manually.' },
        { icon: '🗑️', title: 'Silent waste', text: 'Stockpiling without visibility turns forgotten products into expired products.' },
        { icon: '⌨️', title: 'Data-entry barrier', text: 'Traditional inventory apps collapse when every item needs typing, date picking and updating.' }
      ],
      note: 'The product starts by removing the most painful habit: manual input.'
    },
    {
      type: 'why',
      marker: 'Why it matters',
      eyebrow: 'Impact at home and store',
      title: 'Small forgotten items create meaningful financial and health risks.',
      subtitle: 'The problem appears daily when cooking, checking the fridge, using medicine, or preparing a shopping list — and peaks during weekly stock-up trips.',
      cards: [
        { icon: '💸', title: 'Financial waste', text: 'Households can lose 5–10% of shopping spend through expired or duplicated essentials.' },
        { icon: '🩺', title: 'Health risk', text: 'Expired medicine, supplements and opened cosmetics directly affect family safety.' },
        { icon: '🏪', title: 'B2B loss', text: 'Small grocery stores lose thin cash flow when expired stock must be discarded.' }
      ],
      metrics: [
        { value: 'Daily', label: 'Moments of uncertainty' },
        { value: 'Weekly', label: 'Stock-up duplication risk' },
        { value: '5–10%', label: 'Estimated household waste' },
        { value: '1 phone', label: 'Enough for Micro-POS' }
      ]
    },
    {
      type: 'positioning',
      marker: 'Problem severity',
      eyebrow: 'Candy • Vitamin • Painkiller',
      title: 'A vitamin for casual users — a painkiller when input becomes hands-free.',
      subtitle: 'The same core problem becomes urgent depending on the user segment and the cost of forgetting.',
      scale: ['Candy', 'Vitamin', 'Painkiller'],
      segments: [
        { tag: 'B2C', title: 'Families and busy homemakers', text: 'Starts as a helpful vitamin, then becomes a painkiller by removing the mental burden of “do we still have this?”' },
        { tag: 'B2B', title: 'Small grocery stores', text: 'A direct painkiller because expiry loss affects cash flow and survival.' }
      ]
    },
    {
      type: 'solution',
      marker: 'The solution',
      eyebrow: 'Smart Home Inventory App',
      title: 'A calm home assistant that turns scanning and speaking into inventory intelligence.',
      subtitle: 'Multimodal AI extracts product names and expiry dates, classifies lifecycle, sends reminders and suggests rebuy actions.',
      features: [
        { icon: '📷', title: 'AI Vision scan', text: 'Scan labels or barcodes to capture product information quickly.' },
        { icon: '🎙️', title: 'AI Voice input', text: 'Say natural phrases like “expires at the end of this month”.' },
        { icon: '🔔', title: 'Smart alerts', text: 'Different reminder logic for fresh food, dry goods, cosmetics and medicine.' },
        { icon: '🛒', title: 'Auto shopping list', text: 'When an item is empty, move it into a rebuy list.' },
        { icon: '🏪', title: 'Micro-POS mode', text: 'A mobile-first stock and expiry workflow for small grocery stores.' }
      ]
    },
    {
      type: 'flow',
      marker: 'Product flow',
      eyebrow: 'Compact user journey',
      title: 'From messy groceries to clear actions in six light steps.',
      subtitle: 'The workflow is intentionally short, forgiving and human-in-the-loop.',
      steps: [
        { icon: '📷', title: 'Scan', text: 'Capture label, barcode or package.' },
        { icon: '🎙️', title: 'Speak', text: 'Add expiry or quantity by voice.' },
        { icon: '✅', title: 'Confirm', text: 'Review AI-filled fields quickly.' },
        { icon: '🗂️', title: 'Track', text: 'Group items by lifecycle and category.' },
        { icon: '🔔', title: 'Alert', text: 'Notify before risk or expiry.' },
        { icon: '🛒', title: 'Rebuy', text: 'Move empty items to shopping list.' }
      ],
      note: 'Designed to fit daily home routines: one hand, one glance, one confirmation.'
    },
    {
      type: 'difference',
      marker: 'Differentiation',
      eyebrow: 'Why this wins',
      title: 'The advantage is not “more features”. It is less effort.',
      subtitle: 'Smart Inventory differentiates through localized AI input, a shared architecture for B2C/B2B, and human confirmation for trust.',
      features: [
        { icon: '✍️', title: 'Zero Text-Entry', text: 'Combines image scanning with natural speech so users do not type each item.' },
        { icon: '🇻🇳', title: 'Vietnamese localization', text: 'Understands Vietnamese date phrases like “nửa năm nữa” or “hạn cuối tháng này”.' },
        { icon: '🧩', title: 'One core architecture', text: 'The same inventory engine scales from family pantry to small-store Micro-POS.' },
        { icon: '👤', title: 'Human-in-the-loop', text: 'AI fills data first, users confirm fast, and mistakes become easy to correct.' }
      ],
      photoLabel: 'Warm UX, practical AI'
    },
    {
      type: 'comparison',
      marker: 'Quantified benefits',
      eyebrow: 'Before vs. after',
      title: 'Clear benefits against manual habits and existing tools.',
      subtitle: 'The value proposition is measured in time saved, better retention, lower waste and lighter operating cost.',
      rows: [
        ['Input time', '30–60 seconds per item', '3–5 seconds with scan + voice'],
        ['User dropout', '>80% after week one', '<20% with hands-free UX'],
        ['B2C waste', '5–10% shopping loss from expired goods', 'Up to 95% less forgotten waste'],
        ['System cost', 'High if AI calls are uncontrolled', 'Hybrid input + free-tier limits'],
        ['Small-store cost', '150k–300k/month + hardware', '100k–200k/month with smartphone']
      ]
    },
    {
      type: 'market',
      marker: 'Market opportunity',
      eyebrow: 'Emerging & scaling',
      title: 'A focused entry point between smart home and micro retail.',
      subtitle: 'The app is positioned at the intersection of home automation, grocery planning, affiliate commerce and lightweight POS for small stores.',
      markets: [
        { title: 'B2C families', text: 'Families managing dry goods, milk, cosmetics, medicine and supplements.', points: ['Freemium adoption', 'Affiliate 2–7%', 'Shopping automation'] },
        { title: 'B2B small grocery', text: 'Small shop owners who need expiry control but avoid complex POS software.', points: ['Micro-SaaS pricing', '100k–200k/month', 'Phone-only workflow'] }
      ],
      metrics: [
        { value: '$358M+', label: 'Vietnam smart home estimate' },
        { value: '9.2%', label: 'Smart home CAGR signal' },
        { value: '$31B+', label: 'E-commerce scale' }
      ]
    },
    {
      type: 'validation',
      marker: 'Validation',
      eyebrow: 'Customer discovery',
      title: 'Interviews confirmed the pain. The MVP must stay simple.',
      subtitle: 'The team interviewed students, office workers, homemakers and families, then translated repeated pain points into a broader survey plan.',
      bigNumber: '13',
      bigLabel: 'exploratory interviews',
      insights: [
        { title: 'Expiry happens often', text: 'Food, medicine, cosmetics and supplements are commonly forgotten.' },
        { title: 'Current methods are fragile', text: 'People rely on memory, notes, paper or Excel — none alert them automatically.' },
        { title: 'Automatic reminders are valued', text: 'Most respondents saw expiry alerts as useful, especially for health-related products.' },
        { title: 'Manual input is the risk', text: 'Some users would avoid the app if adding products takes too much effort.' },
        { title: 'Expert feedback', text: 'Focus on families with children, frequent medicine users, and expiry reminders before expanding inventory depth.' }
      ]
    },
    {
      type: 'strategy',
      marker: 'Future + technical strategy',
      eyebrow: 'Defense-ready architecture',
      title: 'Expansion is planned, but the MVP stays disciplined.',
      subtitle: 'The roadmap connects product growth with technical mitigation for AI cost, accuracy and long-term usage.',
      strategies: [
        { tag: 'Expansion', title: 'Recommendation engine', text: 'Compare prices and suggest alternatives when a household essential runs out.' },
        { tag: 'Expansion', title: 'Family sync', text: 'Offline-first local storage with real-time synchronization for shared shopping lists.' },
        { tag: 'Expansion', title: 'Data insights', text: 'Anonymized trend data can support future FMCG analytics.' },
        { tag: 'Risk control', title: 'API cost', text: 'Prompt caching, free-tier item limits, and premium-only advanced voice.' },
        { tag: 'Risk control', title: 'AI accuracy', text: 'Confirmation screen protects against blurry labels and wrong expiry extraction.' },
        { tag: 'Risk control', title: 'User laziness', text: 'Predictive reminders ask users to mark likely consumed items with one tap.' }
      ]
    },
    {
      type: 'closing',
      marker: 'Closing vision',
      eyebrow: 'Product vision',
      title: 'Less waste. Less worry. A calmer home routine.',
      subtitle: 'Smart Inventory is not just an inventory list. It is a family care layer that helps people remember what matters before it becomes a problem.',
      quote: 'The winning product is the one that makes responsible household management feel effortless.',
      pillars: [
        { title: 'Human-centered AI', text: 'Technology supports habits instead of forcing new ones.' },
        { title: 'Local-first relevance', text: 'Vietnamese language, shopping habits and small-store reality are built in.' },
        { title: 'Scalable business path', text: 'B2C adoption, affiliate commerce and Micro-SaaS can grow from one core engine.' }
      ]
    }
  ],
  vi: [
    {
      type: 'cover',
      marker: 'Mở đầu',
      eyebrow: 'Chăm sóc gia đình bằng AI',
      title: 'Smart Home Inventory App',
      subtitle: 'Ứng dụng quản lý đồ dùng và hạn sử dụng bằng AI, dành cho gia đình và tiệm tạp hóa nhỏ.',
      tagline: 'Biết nhà còn gì. Dùng trước khi hết hạn. Mua lại đúng lúc cần.',
      imageLabel: 'Thiết kế xoay quanh nhịp sống gia đình',
      pills: ['AI Vision', 'AI Voice', 'Nhắc hạn', 'Danh sách mua sắm', 'Micro-POS']
    },
    {
      type: 'problem',
      marker: 'Vấn đề',
      eyebrow: 'Ma sát hằng ngày',
      title: 'Vấn đề thật sự không phải là cất đồ. Mà là phải nhớ quá nhiều.',
      subtitle: 'Gia đình hiện đại mua nhiều hơn, tích trữ nhiều hơn và cũng dễ quên hơn. Các app quản lý kho thất bại vì bắt người bận rộn nhập liệu quá nhiều.',
      cards: [
        { icon: '🧠', title: 'Gánh nặng nhận thức', text: 'Người quản lý gia đình phải tự nhớ vòng đời của thực phẩm, thuốc, mỹ phẩm và đồ khô.' },
        { icon: '🗑️', title: 'Lãng phí thầm lặng', text: 'Tích trữ mà không kiểm soát khiến sản phẩm bị quên đến lúc hết hạn.' },
        { icon: '⌨️', title: 'Rào cản nhập liệu', text: 'App truyền thống dễ bị bỏ vì người dùng phải gõ tên, chọn ngày và cập nhật từng món.' }
      ],
      note: 'Sản phẩm bắt đầu bằng việc loại bỏ thói quen đau nhất: nhập liệu thủ công.'
    },
    {
      type: 'why',
      marker: 'Vì sao quan trọng',
      eyebrow: 'Tác động trong nhà và cửa hàng',
      title: 'Những món đồ bị quên tạo ra rủi ro tài chính và sức khỏe đáng kể.',
      subtitle: 'Vấn đề xuất hiện hằng ngày khi nấu ăn, mở tủ lạnh, dùng thuốc hoặc chuẩn bị đi chợ — và tăng mạnh vào các chuyến mua sắm cuối tuần.',
      cards: [
        { icon: '💸', title: 'Lãng phí tài chính', text: 'Gia đình có thể mất 5–10% chi tiêu mua sắm vì đồ hết hạn hoặc mua trùng.' },
        { icon: '🩺', title: 'Rủi ro sức khỏe', text: 'Thuốc, thực phẩm chức năng và mỹ phẩm quá hạn ảnh hưởng trực tiếp đến an toàn gia đình.' },
        { icon: '🏪', title: 'Tổn thất B2B', text: 'Tiệm tạp hóa nhỏ chịu lỗ trực tiếp khi phải hủy hàng tồn hết hạn.' }
      ],
      metrics: [
        { value: 'Hằng ngày', label: 'Khoảnh khắc không chắc còn gì' },
        { value: 'Hằng tuần', label: 'Rủi ro mua trùng khi tích trữ' },
        { value: '5–10%', label: 'Ước tính lãng phí gia đình' },
        { value: '1 điện thoại', label: 'Đủ cho Micro-POS' }
      ]
    },
    {
      type: 'positioning',
      marker: 'Mức độ vấn đề',
      eyebrow: 'Candy • Vitamin • Painkiller',
      title: 'Là vitamin với người dùng nhẹ — nhưng thành painkiller khi nhập liệu rảnh tay.',
      subtitle: 'Cùng một vấn đề sẽ trở nên cấp thiết hơn tùy vào nhóm người dùng và cái giá của việc quên.',
      scale: ['Candy', 'Vitamin', 'Painkiller'],
      segments: [
        { tag: 'B2C', title: 'Gia đình và người nội trợ bận rộn', text: 'Ban đầu là công cụ hữu ích, sau đó thành painkiller vì giảm áp lực “nhà còn món này không?”' },
        { tag: 'B2B', title: 'Tiệm tạp hóa nhỏ', text: 'Là painkiller thật sự vì hàng hết hạn ảnh hưởng trực tiếp đến dòng tiền và sự sống còn.' }
      ]
    },
    {
      type: 'solution',
      marker: 'Giải pháp',
      eyebrow: 'Smart Home Inventory App',
      title: 'Một trợ lý gia đình nhẹ nhàng, biến quét và nói thành dữ liệu quản lý thông minh.',
      subtitle: 'AI đa phương thức trích xuất tên sản phẩm và hạn sử dụng, phân loại vòng đời, nhắc hạn và gợi ý mua lại.',
      features: [
        { icon: '📷', title: 'Quét bằng AI Vision', text: 'Quét nhãn hoặc barcode để lấy thông tin sản phẩm nhanh.' },
        { icon: '🎙️', title: 'Nhập bằng AI Voice', text: 'Nói tự nhiên như “hạn cuối tháng này” hoặc “nửa năm nữa”.' },
        { icon: '🔔', title: 'Nhắc hạn thông minh', text: 'Logic nhắc khác nhau cho đồ tươi, đồ khô, mỹ phẩm và thuốc.' },
        { icon: '🛒', title: 'Danh sách mua sắm tự động', text: 'Khi món đồ hết, hệ thống gợi ý đưa vào danh sách mua lại.' },
        { icon: '🏪', title: 'Chế độ Micro-POS', text: 'Luồng nhập kho và quản lý date nhanh trên điện thoại cho tiệm nhỏ.' }
      ]
    },
    {
      type: 'flow',
      marker: 'Luồng sản phẩm',
      eyebrow: 'Hành trình ngắn gọn',
      title: 'Từ túi đồ lộn xộn đến hành động rõ ràng trong sáu bước nhẹ.',
      subtitle: 'Luồng sử dụng được thiết kế ngắn, dễ sửa và có bước xác nhận của con người.',
      steps: [
        { icon: '📷', title: 'Quét', text: 'Chụp nhãn, barcode hoặc bao bì.' },
        { icon: '🎙️', title: 'Nói', text: 'Thêm hạn sử dụng hoặc số lượng bằng giọng nói.' },
        { icon: '✅', title: 'Xác nhận', text: 'Kiểm tra nhanh thông tin AI điền sẵn.' },
        { icon: '🗂️', title: 'Theo dõi', text: 'Nhóm sản phẩm theo vòng đời và danh mục.' },
        { icon: '🔔', title: 'Nhắc', text: 'Thông báo trước khi rủi ro hoặc hết hạn.' },
        { icon: '🛒', title: 'Mua lại', text: 'Đưa món đã hết vào danh sách đi chợ.' }
      ],
      note: 'Phù hợp thói quen gia đình: một tay thao tác, một lần nhìn, một lần xác nhận.'
    },
    {
      type: 'difference',
      marker: 'Điểm khác biệt',
      eyebrow: 'Vì sao có lợi thế',
      title: 'Lợi thế không nằm ở “nhiều tính năng hơn”. Mà là ít công sức hơn.',
      subtitle: 'Smart Inventory khác biệt nhờ nhập liệu AI bản địa hóa, kiến trúc dùng chung cho B2C/B2B và xác nhận nhanh để tạo sự tin cậy.',
      features: [
        { icon: '✍️', title: 'Không cần gõ thủ công', text: 'Kết hợp quét ảnh và giọng nói tự nhiên để người dùng không phải nhập từng món.' },
        { icon: '🇻🇳', title: 'Bản địa hóa tiếng Việt', text: 'Hiểu cách nói ngày tháng kiểu Việt Nam như “nửa năm nữa”, “hạn cuối tháng này”.' },
        { icon: '🧩', title: 'Một kiến trúc lõi', text: 'Cùng engine quản lý kho có thể mở rộng từ tủ lạnh gia đình đến Micro-POS.' },
        { icon: '👤', title: 'Con người xác nhận', text: 'AI điền trước, người dùng xác nhận nhanh, lỗi nhận diện dễ sửa.' }
      ],
      photoLabel: 'UX ấm áp, AI thực dụng'
    },
    {
      type: 'comparison',
      marker: 'Lợi ích định lượng',
      eyebrow: 'Trước và sau',
      title: 'Lợi ích rõ ràng so với thói quen thủ công và công cụ hiện có.',
      subtitle: 'Giá trị được đo bằng thời gian tiết kiệm, khả năng duy trì sử dụng, giảm lãng phí và chi phí vận hành nhẹ hơn.',
      rows: [
        ['Thời gian nhập liệu', '30–60 giây cho mỗi sản phẩm', '3–5 giây bằng quét + nói'],
        ['Tỷ lệ bỏ cuộc', '>80% sau tuần đầu', '<20% nhờ trải nghiệm rảnh tay'],
        ['Lãng phí B2C', 'Mất 5–10% chi tiêu vì đồ hết hạn', 'Giảm đến 95% đồ bị quên phải bỏ'],
        ['Chi phí hệ thống', 'Cao nếu gọi AI không kiểm soát', 'Hybrid input + giới hạn tài khoản miễn phí'],
        ['Chi phí tiệm nhỏ', '150k–300k/tháng + phần cứng', '100k–200k/tháng bằng smartphone']
      ]
    },
    {
      type: 'market',
      marker: 'Cơ hội thị trường',
      eyebrow: 'Đang phát triển mạnh',
      title: 'Một điểm vào tập trung giữa smart home và bán lẻ siêu nhỏ.',
      subtitle: 'Ứng dụng nằm ở giao điểm của tự động hóa gia đình, lập kế hoạch mua sắm, affiliate commerce và POS gọn nhẹ cho tiệm nhỏ.',
      markets: [
        { title: 'Gia đình B2C', text: 'Gia đình cần quản lý đồ khô, sữa, mỹ phẩm, thuốc và thực phẩm chức năng.', points: ['Freemium để mở rộng', 'Affiliate 2–7%', 'Tự động hóa mua sắm'] },
        { title: 'Tiệm tạp hóa B2B', text: 'Chủ tiệm nhỏ cần kiểm soát hạn dùng nhưng ngại phần mềm POS phức tạp.', points: ['Micro-SaaS', '100k–200k/tháng', 'Chỉ cần điện thoại'] }
      ],
      metrics: [
        { value: '$358M+', label: 'Ước tính smart home Việt Nam' },
        { value: '9.2%', label: 'Tín hiệu CAGR smart home' },
        { value: '$31B+', label: 'Quy mô TMĐT' }
      ]
    },
    {
      type: 'validation',
      marker: 'Kiểm chứng',
      eyebrow: 'Khám phá khách hàng',
      title: 'Phỏng vấn xác nhận nỗi đau. MVP phải thật đơn giản.',
      subtitle: 'Nhóm đã phỏng vấn sinh viên, nhân viên văn phòng, người nội trợ và người có gia đình, sau đó chuyển insight lặp lại thành kế hoạch khảo sát rộng hơn.',
      bigNumber: '13',
      bigLabel: 'cuộc phỏng vấn khám phá',
      insights: [
        { title: 'Hết hạn xảy ra thường xuyên', text: 'Thực phẩm, thuốc, mỹ phẩm và thực phẩm chức năng là nhóm dễ bị quên.' },
        { title: 'Cách hiện tại rất mong manh', text: 'Người dùng dựa vào trí nhớ, ghi chú, giấy hoặc Excel — nhưng không có cảnh báo tự động.' },
        { title: 'Nhắc hạn tự động có giá trị', text: 'Đa số thấy tính năng nhắc hạn hữu ích, đặc biệt với sản phẩm liên quan sức khỏe.' },
        { title: 'Nhập liệu thủ công là rủi ro', text: 'Một số người sẽ không dùng nếu thao tác thêm sản phẩm quá tốn công.' },
        { title: 'Phản hồi chuyên gia', text: 'Nên tập trung vào gia đình có con nhỏ, người dùng thuốc thường xuyên và tính năng nhắc hạn trước khi mở rộng quản lý kho sâu.' }
      ]
    },
    {
      type: 'strategy',
      marker: 'Mở rộng + kỹ thuật',
      eyebrow: 'Kiến trúc sẵn sàng bảo vệ',
      title: 'Có kế hoạch mở rộng, nhưng MVP vẫn phải tập trung.',
      subtitle: 'Roadmap kết nối tăng trưởng sản phẩm với chiến lược giảm rủi ro về chi phí AI, độ chính xác và thói quen sử dụng dài hạn.',
      strategies: [
        { tag: 'Mở rộng', title: 'Recommendation engine', text: 'So sánh giá và gợi ý lựa chọn thay thế khi đồ dùng gia đình hết.' },
        { tag: 'Mở rộng', title: 'Đồng bộ gia đình', text: 'Offline-first với đồng bộ thời gian thực cho danh sách mua sắm chung.' },
        { tag: 'Mở rộng', title: 'Data insights', text: 'Dữ liệu xu hướng đã ẩn danh có thể phục vụ phân tích FMCG trong tương lai.' },
        { tag: 'Kiểm soát rủi ro', title: 'Chi phí API', text: 'Caching prompt, giới hạn item miễn phí và chỉ mở voice nâng cao cho Premium.' },
        { tag: 'Kiểm soát rủi ro', title: 'Độ chính xác AI', text: 'Màn hình xác nhận giúp xử lý nhãn mờ hoặc AI đọc sai hạn sử dụng.' },
        { tag: 'Kiểm soát rủi ro', title: 'Người dùng lười cập nhật', text: 'Nhắc dự đoán tiêu thụ để đánh dấu món có thể đã hết chỉ bằng một chạm.' }
      ]
    },
    {
      type: 'closing',
      marker: 'Tầm nhìn kết thúc',
      eyebrow: 'Tầm nhìn sản phẩm',
      title: 'Bớt lãng phí. Bớt lo. Nhịp sống gia đình nhẹ hơn.',
      subtitle: 'Smart Inventory không chỉ là danh sách đồ dùng. Đây là lớp chăm sóc gia đình giúp mọi người nhớ điều quan trọng trước khi nó trở thành vấn đề.',
      quote: 'Sản phẩm thắng cuộc là sản phẩm khiến việc quản lý gia đình có trách nhiệm trở nên nhẹ nhàng.',
      pillars: [
        { title: 'AI lấy con người làm trung tâm', text: 'Công nghệ hỗ trợ thói quen, không ép người dùng học lại từ đầu.' },
        { title: 'Phù hợp thực tế Việt Nam', text: 'Ngôn ngữ, thói quen mua sắm và bối cảnh tiệm nhỏ được đưa vào sản phẩm.' },
        { title: 'Đường tăng trưởng rõ ràng', text: 'B2C, affiliate commerce và Micro-SaaS có thể phát triển từ một engine lõi.' }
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

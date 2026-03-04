import { useState } from "react";
import { Navbar, type Language } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";

const translations = {
  en: {
    nav: { services: "Services", experience: "Experience", contact: "Contact", book: "Book Consultation" },
    hero: {
      badge: "Premier Financial Holding",
      titlePart1: "Global Payment",
      titleAccent: "Orchestration",
      titlePart2: "& Processing",
      subtitle: "The financial bridge between countries and organizations. We organize seamless, secure, and compliant payment processing anywhere in the world.",
      cta: "Explore Services"
    },
    services: {
      consulting: {
        title: "Financial & IT Consulting",
        fullDesc: "Companies turn to us for bespoke IT solutions tailored to their business needs. Our expertise ranges from CRM development to AI implementation and training.\n\nWe create a roadmap, select top-tier developers, and oversee every stage of software assembly. Additionally, we provide consulting on optimizing operational algorithms using advanced IT solutions."
      },
      paymentAgent: {
        title: "Payment Agent",
        fullDesc: "We act as a reliable bridge for international trade, facilitating agent-based cross-border payments for the supply of goods and services.\n\nOur streamlined process ensures compliance and speed, with competitive commissions starting from just 1%."
      },
      processing: {
        title: "Payment Processing",
        fullDesc: "Nexus Bridge Holding provides robust payment processing solutions specifically designed for online platforms.\n\nWe handle high-volume transactions with maximum security and efficiency. Our processing services come with attractive rates starting from 2%."
      }
    },
    experience: {
      titlePart1: "Accredited Partner",
      titlePart2: "for Your",
      titleAccent: "Business",
      desc: "A legal entity authorized to conduct operations with digital assets, accredited by licensed crypto exchanges in Thailand and Indonesia.",
      stats: { years: "Years on the Market", payments: "Processed Volume" }
    },
    contact: {
      titlePart1: "Contact",
      titleAccent: "Us",
      subtitle: "Ready to streamline your global payments? Reach out to our team of experts for a tailored consultation.",
      infoTitle: "Get in Touch",
      formTitle: "Book a Consultation",
      placeholder: "Tell us about your processing needs...",
      send: "Send Request",
      sending: "Sending...",
      labels: {
        email: "Email",
        phone: "Phone",
        hq: "Address",
        operating: "Operating globally across Europe & Asia",
        name: "Full Name",
        workEmail: "Work Email",
        message: "Project Details / Message",
        telegram: "Telegram Chat"
      }
    }
  },
  zh: {
    nav: { services: "服务", experience: "经验", contact: "联系我们", book: "预约咨询" },
    hero: {
      badge: "顶级金融控股",
      titlePart1: "全球支付",
      titleAccent: "编排",
      titlePart2: "与处理",
      subtitle: "国家与组织之间的金融桥梁。我们在全球范围内组织无缝、安全且合规的支付处理。",
      cta: "探索服务"
    },
    services: {
      consulting: {
        title: "财务与 IT 咨询",
        fullDesc: "各公司向我们寻求根据其业务需求量身定制的 IT 解决方案。我们的专业知识涵盖从 CRM 开发到 AI 实施和培训的各个领域。\n\n我们制定路线图，挑选顶级开发人员，并监督软件组装的每个阶段。此外，我们还提供有关使用先进 IT 解决方案优化公司运营算法的咨询。"
      },
      paymentAgent: {
        title: "支付代理",
        fullDesc: "我们充当国际贸易的可靠桥梁，促进货物和服务供应的基于代理的跨境支付。\n\n我们精简的流程确保了合规性和速度，佣金仅从 1% 起，具有竞争力。"
      },
      processing: {
        title: "支付处理",
        fullDesc: "Nexus Bridge Holding 提供专为在线平台设计的强大支付处理解决方案。\n\n我们以最高的安全性和效率处理大额交易。我们的处理服务具有极具吸引力的费率，从 2% 起。"
      }
    },
    experience: {
      titlePart1: "认可的",
      titlePart2: "业务",
      titleAccent: "合作伙伴",
      desc: "经泰国和印度尼西亚许可建立的加密货币交易所认可，有权进行数字资产业务的法律实体。",
      stats: { years: "市场年数", payments: "交易额" }
    },
    contact: {
      titlePart1: "联系",
      titleAccent: "我们",
      subtitle: "准备好精简您的全球支付了吗？联系我们的专家团队，获取量身定制的咨询。",
      infoTitle: "联系方式",
      formTitle: "预约咨询",
      placeholder: "告诉我们您的处理需求...",
      send: "发送请求",
      sending: "发送中...",
      labels: {
        email: "电子邮件",
        phone: "电话",
        hq: "地址",
        operating: "业务覆盖欧洲和亚洲",
        name: "全名",
        workEmail: "工作邮箱",
        message: "项目详情/消息",
        telegram: "电报聊天"
      }
    }
  },
  th: {
    nav: { services: "บริการ", experience: "ประสบการณ์", contact: "ติดต่อเรา", book: "จองการปรึกษา" },
    hero: {
      badge: "โฮลดิ้งทางการเงินชั้นนำ",
      titlePart1: "การจัดการการชำระเงิน",
      titleAccent: "ระดับโลก",
      titlePart2: "และการประมวลผล",
      subtitle: "สะพานเชื่อมทางการเงินระหว่างประเทศและองค์กร เราจัดเตรียมการประมวลผลการชำระเงินที่ราบรื่น ปลอดภัย และถูกต้องตามกฎระเบียบทุกที่ในโลก",
      cta: "สำรวจบริการ"
    },
    services: {
      consulting: {
        title: "ที่ปรึกษาด้านการเงินและไอที",
        fullDesc: "บริษัทต่างๆ หันมาหาเราเพื่อรับโซลูชันไอทีที่ปรับแต่งตามความต้องการทางธุรกิจ ความเชี่ยวชาญของเรามีตั้งแต่การพัฒนา CRM ไปจนถึงการใช้งานและการฝึกอบรม AI\n\nเราจัดทำแผนงาน คัดเลือกนักพัฒนาระดับแนวหน้า และดูแลทุกขั้นตอนของการประกอบซอฟต์แวร์ นอกจากนี้ เรายังให้คำปรึกษาเกี่ยวกับการเพิ่มประสิทธิภาพอัลกอริทึมการดำเนินงานของบริษัทโดยใช้โซลูชันไอทีขั้นสูง"
      },
      paymentAgent: {
        title: "ตัวแทนการชำระเงิน",
        fullDesc: "เราทำหน้าที่เป็นสะพานเชื่อมที่เชื่อถือได้สำหรับการค้าระหว่างประเทศ อำนวยความสะดวกในการชำระเงินข้ามพรมแดนผ่านตัวแทนสำหรับการจัดหาสินค้าและบริการ\n\nกระบวนการที่คล่องตัวของเราช่วยให้มั่นใจได้ถึงความสอดคล้องกับกฎระเบียบและความรวดเร็ว โดยมีค่าคอมมิชชั่นที่แข่งขันได้เริ่มต้นเพียง 1%"
      },
      processing: {
        title: "การประมวลผลการชำระเงิน",
        fullDesc: "Nexus Bridge Holding นำเสนอโซลูชันการประมวลผลการชำระเงินที่แข็งแกร่งซึ่งออกแบบมาเป็นพิเศษสำหรับแพลตฟอร์มออนไลน์\n\nเราจัดการธุรกรรมปริมาณมากด้วยความปลอดภัยและประสิทธิภาพสูงสุด บริการประมวลผลของเรามาพร้อมกับอัตราที่น่าดึงดูดเริ่มต้นที่ 2%"
      }
    },
    experience: {
      titlePart1: "พันธมิตรที่ได้รับ",
      titlePart2: "การรับรองสำหรับ",
      titleAccent: "ธุรกิจของคุณ",
      desc: "นิติบุคคลที่มีสิทธิ์ดำเนินธุรกรรมเกี่ยวกับสินทรัพย์ดิจิทัล โดยได้รับการรับรองจากศูนย์ซื้อขายคริปโตที่ได้รับใบอนุญาตในประเทศไทยและอินโดนีเซีย",
      stats: { years: "ปีในตลาด", payments: "ปริมาณการทำธุรกรรม" }
    },
    contact: {
      titlePart1: "ติดต่อ",
      titleAccent: "เรา",
      subtitle: "พร้อมที่จะเพิ่มประสิทธิภาพการชำระเงินทั่วโลกของคุณหรือยัง? ติดต่อทีมผู้เชี่ยวชาญของเราเพื่อขอรับการปรึกษาที่ปรับแต่งให้เหมาะกับคุณ",
      infoTitle: "ข้อมูลติดต่อ",
      formTitle: "จองการปรึกษา",
      placeholder: "บอกเราเกี่ยวกับความต้องการในการประมวลผลของคุณ...",
      send: "ส่งคำขอ",
      sending: "กำลังส่ง...",
      labels: {
        email: "อีเมล",
        phone: "โทรศัพท์",
        hq: "ที่อยู่",
        operating: "ดำเนินงานทั่วโลกทั้งในยุโรปและเอเชีย",
        name: "ชื่อ-นามสกุล",
        workEmail: "อีเมลที่ทำงาน",
        message: "รายละเอียดโครงการ / ข้อความ",
        telegram: "แชท Telegram"
      }
    }
  }
};

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar lang={lang} setLang={setLang} t={t} />
      <main>
        <Hero t={t} />
        <Services t={t} />
        <Experience t={t} />
        <Contact t={t} />
      </main>
      <Footer />
    </div>
  );
}

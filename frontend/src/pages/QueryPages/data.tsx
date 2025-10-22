import img from "@/assets/images/image 414.png";
import return_goods from "@/assets/images/return.png";
import resolution from "@/assets/images/resolution.png";
import feedback from "@/assets/images/feedback.png";
import report from "@/assets/images/image 418.png";
import others from "@/assets/images/image 419.png";


export default  [
    {
      title: "Help Center & FAQs",
      description:
        "A comprehensive knowledge base with answers to common questions about orders, payments, returns, and bidding.",
      additional:
        "Guides on how to use Palyznc, including account setup, product listings, and dispute resolution.",
      img: img,
      link: "help-center",
    },
    {
      title: "Order & Dispute Resolution",
      description:
        "Buyers and sellers can report issues related to transactions, such as missing items, incorrect orders or payment disputes.",
      additional:
        "Mediation support is available to facilitate fair resolutions.",
      img: resolution,
      link: "",
    },
    {
      title: "Returns & Refund Assistance",
      description:
        "Step-by-step guidance on initiating returns and requesting refunds.",
      additional:
        "Automated processing for eligible refunds to streamline the experience.",
      img: return_goods,
      link: "return-refund",
    },
    {
      title: "Feedback",
      description:
        "Users can submit feedback on their experience with Palyznc.",
      additional:
        "Admins can review and respond to feedback to improve the platform.",
      img: feedback,
      link: "feedback",
    },
    {
      title: "Report Something Suspicious",
      description:
        "If you come across any suspicious activity, fraudulent behavior, or policy violations, please report it immediately so we can take action.",
      img: report,
      link: "",
    },
    {
      title: "Others",
      description: "Users can reach out via email for personalized assistance.",
      img: others,
      link: "others",
    },
  ];
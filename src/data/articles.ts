export interface Article {
  id: string;
  title: string;
  desc: string;
  image: string;
  type: 'landscape' | 'portrait';
  size: 'small' | 'normal' | 'large';
  fastener: 'tape' | 'pin' | 'clip';
  sticker?: 'hot' | 'new';
  contentType: 'pdf' | 'html' | 'text' | 'audio' | 'youtube';
  contentPath: string; // Path to content file/folder in public/articles
  textContent?: string; // Only used when contentType === 'text'
  author: string;
  date: string;
  category: string;
  enabled: boolean; // Enable/disable article
}

export const articles: Article[] = [
  
  {
    id: "nhung-nguoi-ve-sinh",
    title: "Những người giữ gìn diện mạo bến cảng'",
    desc: "Những bàn tay thầm lặng giữ vững vẻ đẹp nơi bến cảng, góp phần tạo nên hình ảnh chuyên nghiệp của VIMC Tân Thuận.",
    image: "public/articles/images/ve-sinh.png",
    type: "landscape",
    size: "large",
    fastener: "pin",
    sticker: "new",
    contentType: "pdf",
    contentPath: "public/articles/nhung-nguoi-giu-gin-dien-mao-ben-cang.pdf",
    author: "Ban HSSE",
    date: "16/12/2025",
    category: "Thông báo",
    enabled: true
  },
  {
    id: "theo-dau-1-ngay-lam-viec",
    title: "Theo Dấu Những Chuyến Tàu: Bên Trong Một Ngày Làm Việc Tại VIMC",
    desc: "Từ cầu cảng đến văn phòng, từ xe nâng đến khu vực chứng từ – mọi vị trí đều liên kết với nhau như một mắt xích của dây chuyền logistics.",
    image: "https://cdn.gamma.app/bye20ip34a6oudf/generated-images/IWYNeQxEZYliLB9K-V42j.png",
    type: "landscape",
    size: "large",
    fastener: "clip",
    sticker: "hot",
    contentType: "html",
    contentPath: "/articles/theo-dau-1-ngay-lam-viec.html",
    author: "Bùi Thị Lê Phương – Nguyễn Việt Hưng – Ngô Thị Quỳnh Như, Lương Quốc Bảo – Đội kho hàng – Trung tâm ĐHKT KV Tân Thuận",
    date: "16/12/2025",
    category: "Tin nổi bật",
    enabled: true
  }
];

// Helper function to get article by ID
export function getArticleById(id: string): Article | undefined {
  return articles.find(article => article.id === id);
}

// Helper function to get enabled articles only
export function getEnabledArticles(): Article[] {
  return articles.filter(article => article.enabled);
}

// Default article template
export const defaultArticle: Omit<Article, 'id'> = {
  title: '',
  desc: '',
  image: '',
  type: 'landscape',
  size: 'normal',
  fastener: 'pin',
  contentType: 'html',
  contentPath: '',
  textContent: '',
  author: '',
  date: new Date().toLocaleDateString('vi-VN'),
  category: '',
  enabled: true
};

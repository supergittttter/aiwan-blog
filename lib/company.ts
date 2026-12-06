export type ProjectStage = "shipping" | "building";

export interface Project {
  id: string;
  name: string;
  summary: string;
  stage: ProjectStage;
  href?: string;
}

export interface Post {
  slug: string;
  title: string;
  date: string;
  body: string;
}

export interface Company {
  name: string;
  form: string;
  site: string;
  email: string;
  github: string;
  intro: string;
  projects: Project[];
  posts: Post[];
}

export const stageLabel: Record<ProjectStage, string> = {
  shipping: "已上线",
  building: "制作中",
};

export const company = {
  name: "AIWAN Studio",
  form: "一人公司",
  site: "https://aiwan.games",
  email: "hello@aiwan.games",
  github: "https://github.com/supergittttter",
  intro:
    "AIWAN Studio 是一个人的 App 工作室。产品自己设计、自己开发。对外站点是 aiwan.games。正在做的是一款本地优先的 AI 会议笔记，录音和转写留在设备上，一次买断，不走订阅。",
  projects: [
    {
      id: "studio-site",
      name: "AIWAN Studio 站点",
      summary: "工作室对外页面，放产品和联系方式。",
      stage: "shipping",
      href: "https://aiwan.games",
    },
    {
      id: "meeting-notes",
      name: "本地优先 AI 会议笔记",
      summary:
        "录音留在设备上，本地转写，再生成摘要。一次买断，没有订阅，也不做账号墙。",
      stage: "building",
    },
  ],
  posts: [
    {
      slug: "one-app-first",
      title: "先做一款买断的本地会议笔记",
      date: "2026-11-21",
      body: "工作室现在只做一款 App，一个本地优先的会议笔记。录音留在设备上，转写也在本地完成。价格是一次买断，不做订阅。它还在制作中，做完之前不会说它已经上架。",
    },
    {
      slug: "how-the-studio-talks",
      title: "一个人的工作室怎么介绍自己",
      date: "2026-12-06",
      body: "这个博客下面有一个对话框。它只根据工作室介绍、项目和这里的文章来回答。辱骂不回应，贴进来的代码和脚本也不处理。",
    },
  ],
} satisfies Company;

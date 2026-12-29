export const languages = { zh: '中文', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'zh';

export const ui = {
	zh: {
		'site.title': 'Yajing Song',
		'site.description': 'Yajing Song 的博客，写 AI、支付，还有以人为本的产品。',
		'nav.posts': '文章',
		'nav.about': '关于',
		'home.hello': '你好，我是 Yajing。',
		'home.lead': '我在新西兰做软件和 AI，现在给支付系统做 AI 助手：你说一句话，它去把事情办完。我最在意的是，用户看完回答，不用再问第二遍。',
		'home.linkedin': '在 LinkedIn 上找我',
		'home.recent': '文章',
		'home.empty': '还没有文章，敬请期待。',
		'post.updated': '更新于',
		'post.back': '← 返回文章列表',
		'post.otherLang': 'Read in English',
		'about.title': '关于我',
		'theme.toggle': '切换深色模式',
	},
	en: {
		'site.title': 'Yajing Song',
		'site.description': "Yajing Song's blog on AI, payments and products that put people first.",
		'nav.posts': 'Posts',
		'nav.about': 'About',
		'home.hello': "Hi, I'm Yajing.",
		'home.lead': 'I build software and AI in New Zealand. Right now I work on AI assistants for payment systems: you say it, they get it done. What I care about most is that after reading the answer, you never have to ask twice.',
		'home.linkedin': 'Find me on LinkedIn',
		'home.recent': 'Posts',
		'home.empty': 'No posts yet. Stay tuned.',
		'post.updated': 'Updated',
		'post.back': '← All posts',
		'post.otherLang': '阅读中文版',
		'about.title': 'About me',
		'theme.toggle': 'Toggle dark mode',
	},
} as const;

export function t(lang: Lang) {
	return (key: keyof (typeof ui)['zh']) => ui[lang][key] ?? ui[defaultLang][key];
}

/** 给路径加语言前缀：中文无前缀，英文为 /en */
export function localePath(lang: Lang, path = '/') {
	const p = path.startsWith('/') ? path : `/${path}`;
	return lang === defaultLang ? p : `/${lang}${p === '/' ? '/' : p}`;
}

export function formatDate(date: Date, lang: Lang) {
	return date.toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en-US', {
		year: 'numeric',
		month: lang === 'zh' ? 'long' : 'short',
		day: 'numeric',
		timeZone: 'Asia/Shanghai',
	});
}

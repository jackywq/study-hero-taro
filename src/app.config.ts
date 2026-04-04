export default defineAppConfig({
  pages: [
    "pages/index/index",
    "pages/topic-set/topic-set",
    "pages/quiz/quiz",
    "pages/result/result",
    "pages/record/record",
    "pages/profile/profile",
    "pages/review/review",
  ],
  window: {
    navigationBarTitleText: "学习英雄",
    navigationBarBackgroundColor: "#FF6B35",
    navigationBarTextStyle: "white",
    backgroundTextStyle: "light",
  },
  tabBar: {
    color: "#666666",
    selectedColor: "#FF6B35",
    backgroundColor: "#ffffff",
    list: [
      {
        pagePath: "pages/index/index",
        text: "首页",
        iconPath: "/assets/icons/home.png",
        selectedIconPath: "/assets/icons/home-active.png",
      },
      {
        pagePath: "pages/record/record",
        text: "记录",
        iconPath: "/assets/icons/record.png",
        selectedIconPath: "/assets/icons/record-active.png",
      },
      {
        pagePath: "pages/profile/profile",
        text: "我的",
        iconPath: "/assets/icons/profile.png",
        selectedIconPath: "/assets/icons/profile-active.png",
      },
    ],
  },
});

Page({
  data: {
    chosenImage: '',
  },
  goDishes() {
    wx.navigateTo({ url: '/pages/dishes/index' });
  },
  goProfile() {
    wx.switchTab
      ? wx.switchTab({ url: '/pages/profile/index' })
      : wx.navigateTo({ url: '/pages/profile/index' });
  },
  onImageChosen(e: WechatMiniprogram.CustomEvent) {
    const { path } = e.detail || {};
    this.setData({ chosenImage: path });
  },
});

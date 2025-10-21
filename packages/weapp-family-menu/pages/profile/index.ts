Page({
  data: {
    user: {
      name: 'Guest',
      email: 'guest@example.com',
    },
  },
  goHome() {
    wx.switchTab
      ? wx.switchTab({ url: '/pages/home/index' })
      : wx.reLaunch({ url: '/pages/home/index' });
  },
});

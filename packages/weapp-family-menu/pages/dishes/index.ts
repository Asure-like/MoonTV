type Dish = { name: string; desc: string };

Page({
  data: {
    dishes: [
      { name: 'Spaghetti Bolognese', desc: 'Classic family favorite' },
      { name: 'Chicken Curry', desc: 'Mild and creamy' },
      { name: 'Vegetable Stir Fry', desc: 'Quick and healthy' },
    ] as Dish[],
  },
  goHome() {
    wx.navigateBack({ delta: 1 });
  },
});

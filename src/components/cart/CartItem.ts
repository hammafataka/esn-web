export class CartItem {
  id;
  image;
  title;
  description: string;
  price: number;
  count: number;
  currency: string;
  content?;

  constructor(id, image, title, description: string, price: number, count: number, currency: string, content) {
    this.id = id;
    this.image = image;
    this.title = title;
    this.description = description;
    this.price = price;
    this.count = count;
    this.currency = currency;
    this.content = content;
  }
}

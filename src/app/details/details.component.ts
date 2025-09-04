import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [RouterModule, CommonModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent {
  product: any;
  products = [
    {id: 1, name: "iPhone 6s", price: 4000, location: "SM Baguio", brand: "Apple", category: "Smartphone", stock: 12, description: "A compact Apple iPhone with a 4.7-inch Retina HD display and 12MP camera. Great for budget users." },
    {id: 2, name: "Samsung Laptop", price: 15000, location: "Tiongsan Harrison", brand: "Samsung", category: "Laptop", stock: 8, description: "Affordable Samsung laptop designed for students and office use with long battery life." },
    {id: 3, name: "Jabra Evolve 20 Black Wired USB A On-Ear Headset", price: 7000, location: "SM Baguio", brand: "Jabra", category: "Headset", stock: 20, description: "Professional wired headset with noise-cancelling microphone for clear calls and meetings." },
    {id: 4, name: "Samsung Galaxy A16", price: 11000, location: "SM Baguio", brand: "Samsung", category: "Smartphone", stock: 15, description: "Mid-range Samsung smartphone with AMOLED display, 5000mAh battery, and triple cameras." },
    {id: 5, name: "Redragon Mouse", price: 3000, location: "Tiongsan, La Trinidad", brand: "Redragon", category: "Accessories", stock: 25, description: "High-performance gaming mouse with customizable RGB lighting and precision sensor." },
    {id: 6, name: "iPhone 16 Pro Max", price: 99000, location: "SM Baguio", brand: "Apple", category: "Smartphone", stock: 10, description: "Flagship Apple iPhone with A18 Bionic chip, 6.9-inch Super Retina XDR display, and advanced camera system." },
    {id: 7, name: "Samsung Galaxy S24 Ultra", price: 85000, location: "SM North Edsa", brand: "Samsung", category: "Smartphone", stock: 12, description: "Premium Samsung smartphone with Snapdragon 8 Gen 3, 200MP camera, and S-Pen support." },
    {id: 8, name: "MacBook Air M3", price: 75000, location: "Greenbelt Makati", brand: "Apple", category: "Laptop", stock: 7, description: "Lightweight and powerful laptop with Apple M3 chip, Liquid Retina display, and all-day battery." },
    {id: 9, name: "Asus ROG Gaming Laptop", price: 120000, location: "Gilmore Tech Center", brand: "Asus", category: "Laptop", stock: 5, description: "High-end gaming laptop with RTX graphics, fast refresh display, and advanced cooling." },
    {id: 10, name: "iPad Pro 12.9 (2024)", price: 68000, location: "SM Megamall", brand: "Apple", category: "Tablet", stock: 9, description: "Large-screen iPad Pro with M3 chip, Apple Pencil Pro support, and stunning Liquid Retina XDR display." },
    {id: 11, name: "Sony WH-1000XM5 Headphones", price: 22000, location: "SM Aura", brand: "Sony", category: "Headphones", stock: 18, description: "Premium wireless headphones with industry-leading noise cancellation and crystal-clear audio." },
    {id: 12, name: "Nintendo Switch OLED", price: 20000, location: "SM Mall of Asia", brand: "Nintendo", category: "Gaming Console", stock: 14, description: "Popular hybrid gaming console with 7-inch OLED display, detachable Joy-Con controllers, and portable mode." },
    {id: 13, name: "GoPro Hero 12", price: 28000, location: "SM Seaside Cebu", brand: "GoPro", category: "Camera", stock: 10, description: "Latest action camera with 5.3K video recording, HyperSmooth stabilization, and waterproof design." },
    {id: 14, name: "Apple Watch Series 10", price: 35000, location: "Trinoma Mall", brand: "Apple", category: "Wearable", stock: 11, description: "Smartwatch with health monitoring, GPS, OLED display, and deep integration with Apple ecosystem."},
    {id: 15, name: "Dell XPS 15", price: 98000, location: "Glorietta Makati", brand: "Dell", category: "Laptop", stock: 6, description: "Premium ultrabook with Intel Core i9, 4K touchscreen, and long-lasting performance for work and creativity."},
    {id: 16, name: "Huawei Mate 60 Pro", price: 72000, location: "SM Baguio", brand: "Huawei", category: "Smartphone", stock: 9, description: "High-performance flagship with advanced AI features, great for photography and productivity."},
    {id: 17, name: "Logitech G Pro X Keyboard", price: 9500, location: "Data Blitz Glorietta", brand: "Logitech", category: "Accessories", stock: 16, description: "Mechanical gaming keyboard with customizable switches and RGB lighting." },
    {id: 18, name: "Canon EOS R10", price: 68000, location: "Henry's Camera Shop", brand: "Canon", category: "Camera", stock: 8, description: "Mirrorless camera with APS-C sensor, 4K video, and fast autofocus." },
    {id: 19, name: "Bose QuietComfort 45", price: 19500, location: "SM North Edsa", brand: "Bose", category: "Headphones", stock: 14, description: "Wireless headphones with powerful noise cancellation and premium comfort." },
    {id: 20, name: "Acer Predator Helios 16", price: 135000, location: "SM Cyberzone", brand: "Acer", category: "Laptop", stock: 4, description: "Gaming laptop with RTX 4080 GPU, advanced cooling, and high refresh display." },
    {id: 21, name: "Samsung Galaxy Tab S9 Ultra", price: 85000, location: "SM Aura", brand: "Samsung", category: "Tablet", stock: 6, description: "Massive AMOLED display tablet with S-Pen support and Snapdragon performance." },
    {id: 22, name: "Dyson V15 Detect Vacuum", price: 40000, location: "SM Megamall", brand: "Dyson", category: "Home Appliance", stock: 10, description: "Smart vacuum cleaner with laser dust detection and powerful suction." },
    {id: 23, name: "PlayStation 5 Slim", price: 33000, location: "SM Mall of Asia", brand: "Sony", category: "Gaming Console", stock: 20, description: "Next-gen console with improved cooling and compact design." },
    {id: 24, name: "Xbox Series X", price: 32000, location: "Greenhills Shopping Center", brand: "Microsoft", category: "Gaming Console", stock: 15, description: "Powerful console with 4K gaming, quick resume, and huge library." },
    {id: 25, name: "Razer Kraken V3 Headset", price: 8500, location: "SM Baguio", brand: "Razer", category: "Headset", stock: 18, description: "Immersive gaming headset with THX Spatial Audio and cooling gel cushions." },
    {id: 26, name: "OnePlus 12 Pro", price: 65000, location: "Greenbelt Makati", brand: "OnePlus", category: "Smartphone", stock: 11, description: "Flagship killer with Snapdragon 8 Gen 3, fast charging, and Hasselblad cameras." },
    {id: 27, name: "MSI Creator Z17", price: 145000, location: "Gilmore Tech Center", brand: "MSI", category: "Laptop", stock: 3, description: "Creator-focused laptop with RTX graphics, mini-LED display, and high performance." },
    {id: 28, name: "Amazon Kindle Paperwhite", price: 8500, location: "Trinoma Mall", brand: "Amazon", category: "E-Reader", stock: 30, description: "Lightweight e-reader with glare-free display and long battery life." },
    {id: 29, name: "DJI Mini 4 Pro Drone", price: 45000, location: "SM Seaside Cebu", brand: "DJI", category: "Drone", stock: 7, description: "Compact drone with 4K HDR video, obstacle sensing, and long flight time." },
    {id: 30, name: "Fitbit Charge 6", price: 12000, location: "SM North Edsa", brand: "Fitbit", category: "Wearable", stock: 22, description: "Fitness tracker with heart-rate monitoring, GPS, and Google integration." }
  ];

  productId: number = 0;
  list: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.products.find(p => p.id === this.productId);
  }
}

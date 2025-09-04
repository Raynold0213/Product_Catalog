import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-list',
  imports: [RouterModule, CommonModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent {
  products = [
    {id: 1, name: "Iphone 6s", price: 4000, location: "SM Baguio"},
    {id: 2, name: "Samsung Laptop", price: 15000, location: "Tiongsan Harrison"},
    {id: 3, name: "Jabra Evolve 20 Black Wired USB A On Ear Headset", price: 7000, location: "SM Baguio"},
    {id: 4, name: "Samsung Galaxy A16", price: 11000, location: "SM Baguio"},
    {id: 5, name: "Redragon Mouse", price: 3000, location: "Tiongsan, La Trinidad"},
    {id: 6, name: "iPhone 16 Pro Max", price: 99000, location: "SM Baguio" },
    {id: 7, name: "Samsung Galaxy S24 Ultra", price: 85000, location: "SM North Edsa" },
    {id: 8, name: "MacBook Air M3", price: 75000, location: "Greenbelt Makati" },
    {id: 9, name: "Asus ROG Gaming Laptop", price: 120000, location: "Gilmore Tech Center" },
    {id: 10, name: "iPad Pro 12.9 (2024)", price: 68000, location: "SM Megamall" },
    {id: 11, name: "Sony WH-1000XM5 Headphones", price: 22000, location: "SM Aura" },
    {id: 12, name: "Nintendo Switch OLED", price: 20000, location: "SM Mall of Asia" },
    {id: 13, name: "GoPro Hero 12", price: 28000, location: "SM Seaside Cebu" },
    {id: 14, name: "Apple Watch Series 10", price: 35000, location: "Trinoma Mall" },
    {id: 15, name: "Dell XPS 15", price: 98000, location: "Glorietta Makati" },
    {id: 16, name: "Huawei Mate 60 Pro", price: 72000, location: "SM Baguio"},
    {id: 17, name: "Logitech G Pro X Keyboard", price: 9500, location: "Data Blitz Glorietta"},
    {id: 18, name: "Canon EOS R10", price: 68000, location: "Henry's Camera Shop"},
    {id: 19, name: "Bose QuietComfort 45", price: 19500, location: "SM North Edsa"},
    {id: 20, name: "Acer Predator Helios 16", price: 135000, location: "SM Cyberzone"},
    {id: 21, name: "Samsung Galaxy Tab S9 Ultra", price: 85000, location: "SM Aura"},
    {id: 22, name: "Dyson V15 Detect Vacuum", price: 40000, location: "SM Megamall"},
    {id: 23, name: "PlayStation 5 Slim", price: 33000, location: "SM Mall of Asia"},
    {id: 24, name: "Xbox Series X", price: 32000, location: "Greenhills Shopping Center"},
    {id: 25, name: "Razer Kraken V3 Headset", price: 8500, location: "SM Baguio"},
    {id: 26, name: "OnePlus 12 Pro", price: 65000, location: "Greenbelt Makati"},
    {id: 27, name: "MSI Creator Z17", price: 145000, location: "Gilmore Tech Center"},
    {id: 28, name: "Amazon Kindle Paperwhite", price: 8500, location: "Trinoma Mall"},
    {id: 29, name: "DJI Mini 4 Pro Drone", price: 45000, location: "SM Seaside Cebu"},
    {id: 30, name: "Fitbit Charge 6", price: 12000, location: "SM North Edsa"},
    
  ];

}

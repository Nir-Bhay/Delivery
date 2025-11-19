import { User, Role, Country, Restaurant } from './types';

export const MOCK_USERS: User[] = [
  {
    _id: 'u1',
    name: 'Nick Fury',
    email: 'nick@shield.com',
    role: Role.ADMIN,
    country: Country.ALL,
    avatar: 'https://picsum.photos/id/1062/100/100',
  },
  {
    _id: 'u2',
    name: 'Captain America',
    email: 'cap@avengers.com',
    role: Role.MANAGER,
    country: Country.AMERICA,
    avatar: 'https://picsum.photos/id/1011/100/100',
  },
  {
    _id: 'u3',
    name: 'Thanos',
    email: 'thanos@titan.com',
    role: Role.MEMBER,
    country: Country.INDIA,
    avatar: 'https://picsum.photos/id/1025/100/100',
  },
];

export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    _id: 'r1',
    name: 'Avengers Shawarma',
    country: Country.AMERICA,
    image: 'https://picsum.photos/id/292/400/300',
    menu: [
      { itemName: 'Classic Chicken Shawarma', price: 12, description: 'The post-battle classic.' },
      { itemName: 'Hulk Smash Burger', price: 15, description: 'Green buns, extra protein.' },
    ],
  },
  {
    _id: 'r2',
    name: 'Stark Tower Bistro',
    country: Country.AMERICA,
    image: 'https://picsum.photos/id/429/400/300',
    menu: [
      { itemName: 'Iron Donut', price: 5, description: 'Technologically advanced pastry.' },
      { itemName: 'Pepper Pot Pie', price: 18, description: 'Hearty and warm.' },
    ],
  },
  {
    _id: 'r3',
    name: 'Mumbai Spice Infinity',
    country: Country.INDIA,
    image: 'https://picsum.photos/id/312/400/300',
    menu: [
      { itemName: 'Titan Thali', price: 10, description: 'Perfectly balanced, as all things should be.' },
      { itemName: 'Gauntlet Butter Chicken', price: 14, description: 'Snap your fingers for flavor.' },
    ],
  },
  {
    _id: 'r4',
    name: 'Delhi Daredevil Dhaba',
    country: Country.INDIA,
    image: 'https://picsum.photos/id/225/400/300',
    menu: [
      { itemName: 'Vigilante Vada Pav', price: 3, description: 'Spicy street food.' },
      { itemName: 'Kingpin Kebab', price: 8, description: 'Large portion for the boss.' },
    ],
  },
];

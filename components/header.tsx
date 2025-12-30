"use client"
// 👆 Bắt buộc với Next.js App Router
// Cho phép component này chạy ở client (dùng useState, onClick, dropdown...)

import Link from "next/link"        // Điều hướng không reload trang
import Image from "next/image"      // Tối ưu ảnh (SEO, lazy-load)
import { ShoppingCart, User, Menu, Search, Package, LogOut, Settings } from "lucide-react"
// 👆 Các icon SVG dùng cho UI

import { Button } from "@/components/ui/button" // Button của shadcn/ui
import { Input } from "@/components/ui/input"   // Input của shadcn/ui
import { useState } from "react"                // Hook quản lý state

// Các component dropdown (menu tài khoản)
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Header() {
  // State dùng để mở / đóng menu mobile
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    // HEADER dính trên cùng màn hình
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">

        {/* ================= LOGO + MENU DESKTOP ================= */}
        <div className="flex items-center gap-2">
          
          {/* Logo – click về trang chủ */}
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-10 w-24 sm:h-12 sm:w-28">
              <Image
                src="/logo.png"
                alt="GP Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Menu desktop – chỉ hiện từ md trở lên */}
          <nav className="ml-8 hidden md:flex items-center gap-6">
            <Link href="/" className="nav-link">Trang chủ</Link>
            <Link href="/customer/about" className="nav-link">Giới thiệu</Link>
            <Link href="/customer/products" className="nav-link">Sản phẩm</Link>
            <Link href="/customer/accessories" className="nav-link">Phụ kiện</Link>
            <Link href="/customer/news" className="nav-link">Tin tức</Link>
            <Link href="/customer/contact" className="nav-link">Liên hệ</Link>
          </nav>
        </div>

        {/* ================= KHU VỰC BÊN PHẢI ================= */}
        <div className="flex items-center gap-4">

          {/* Ô tìm kiếm – chỉ hiện trên màn hình lớn */}
          <div className="hidden lg:flex relative max-w-sm items-center">
            <Search className="absolute left-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Tìm kiếm..."
              className="pl-9 h-9 w-[200px] lg:w-[300px] bg-muted/50 border-none"
            />
          </div>

          {/* Giỏ hàng */}
          <Link href="/customer/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />

              {/* Badge số lượng sản phẩm (demo) */}
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                2
              </span>
            </Button>
          </Link>

          {/* ================= MENU TÀI KHOẢN ================= */}
          <DropdownMenu>
            {/* Nút bấm mở dropdown */}
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="hidden sm:flex">
                <User className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>

            {/* Nội dung dropdown */}
            <DropdownMenuContent align="end" className="w-56 font-bold uppercase italic">
              <DropdownMenuLabel>
                Tài khoản của tôi
              </DropdownMenuLabel>

              <DropdownMenuSeparator />

              {/* Hồ sơ */}
              <DropdownMenuItem asChild>
                <Link href="/customer/profile" className="flex items-center">
                  <User className="mr-2 h-4 w-4" />
                  Hồ sơ
                </Link>
              </DropdownMenuItem>

              {/* Đơn hàng */}
              <DropdownMenuItem asChild>
                <Link href="/customer/orders" className="flex items-center">
                  <Package className="mr-2 h-4 w-4" />
                  Đơn hàng
                </Link>
              </DropdownMenuItem>

              {/* Cài đặt */}
              <DropdownMenuItem asChild>
                <Link href="/customer/settings" className="flex items-center">
                  <Settings className="mr-2 h-4 w-4" />
                  Cài đặt
                </Link>
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              {/* Đăng xuất (chưa gắn logic) */}
              <DropdownMenuItem className="text-destructive flex items-center">
                <LogOut className="mr-2 h-4 w-4" />
                Đăng xuất
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* ================= NÚT MENU MOBILE ================= */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Nút đăng nhập – chỉ hiện desktop */}
          <Link href="/auth/login">
            <Button className="hidden md:flex font-black uppercase italic">
              Đăng nhập
            </Button>
          </Link>
        </div>
      </div>

      {/* ================= MENU MOBILE ================= */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border p-4 bg-background">
          <nav className="flex flex-col gap-4 font-bold uppercase italic">
            <Link href="/">Trang chủ</Link>
            <Link href="/customer/about">Giới thiệu</Link>
            <Link href="/customer/products">Sản phẩm</Link>
            <Link href="/customer/accessories">Phụ kiện</Link>
            <Link href="/customer/news">Tin tức</Link>
            <Link href="/customer/contact">Liên hệ</Link>

            <hr />

            <Link href="/auth/login">
              <Button className="w-full">Đăng nhập</Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

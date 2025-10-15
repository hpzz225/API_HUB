# 1️⃣ Sử dụng Node.js để build frontend
FROM node:20 AS build


# 2️⃣ Thiết lập thư mục làm việc
WORKDIR /app

# 3️⃣ Copy toàn bộ project vào container
COPY . .

# 4️⃣ Cài đặt dependencies và build
RUN npm install && npm run build

# 5️⃣ Sử dụng Nginx để phục vụ ứng dụng React Vite
FROM nginx:alpine

# 6️⃣ Copy files build từ bước trước vào thư mục Nginx
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf  
# 7️⃣ Expose cổng 80 để Nginx chạy
EXPOSE 80

# 8️⃣ Chạy Nginx
CMD ["nginx", "-g", "daemon off;"]

# 使用轻量级的Nginx Alpine镜像作为基础
FROM nginx:alpine
# 将本地的src目录下的所有文件复制到容器中Nginx的默认静态文件目录
COPY src/ /usr/share/nginx/html/
# 暴露容器的80端口，以便外部可以访问
EXPOSE 80
# 启动Nginx服务器（alpine镜像中nginx命令的路径可能是/usr/sbin/nginx）
CMD ["nginx", "-g", "daemon off;"]
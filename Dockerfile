FROM nginx:alpine
COPY . /tmp/site
RUN mkdir -p /usr/share/nginx/html && find /tmp/site -maxdepth 1 -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' -o -name '*.ico' -o -name '*.svg' -o -name '*.txt' -o -name '*.xml' \) -exec cp {} /usr/share/nginx/html/ \; && for d in assets market doner; do if [ -d /tmp/site/$d ]; then cp -R /tmp/site/$d /usr/share/nginx/html/; fi; done && rm -rf /tmp/site
COPY railway-nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080

# 赛艇回放台

`npm ci` 安装，`npm run dev` 本机看成绩和分段，`npm test` 检查计时与速度。`npm run build` 后把整个 dist 交给赛事方，`npm run preview` 预览同一目录。

回放组在本地做计时演练时用 `npm run build -- --sourcemap`，再用 `npm run preview` 看效果。`npm run --silent capture -- replay.json > sample.json` 将模拟时段配到这一版实际脚本的计时点，`npm run busy -- sample.json` 按源文件列出每条记录时长相加的毫秒数。不要把演练数字当实测帧率。

演练表每行是计时点名、开始和结束毫秒，时间为非负整数，左闭右开，结束晚于开始。计时点可以重复，时段允许交叠。采样文件是数组，每项有 start、end、相对 dist 的脚本 file、从 1 起的行 line、从 0 起的列 column。采样只针对本次构建。

"""生成成都大学小程序 tabBar 图标 (81x81px PNG)"""
import os
from PIL import Image, ImageDraw

OUTPUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "miniprogram", "images", "tabbar")
os.makedirs(OUTPUT_DIR, exist_ok=True)

SIZE = 81
GRAY = (153, 153, 153, 255)
RED = (192, 57, 43, 255)
TRANSPARENT = (0, 0, 0, 0)

def create_icon(draw_func, color, filename):
    img = Image.new("RGBA", (SIZE, SIZE), TRANSPARENT)
    draw = ImageDraw.Draw(img)
    draw_func(draw, color)
    img.save(os.path.join(OUTPUT_DIR, filename))
    print(f"  Generated: {filename}")

def draw_home(draw, color):
    # 房子: 三角形屋顶 + 矩形主体 + 门
    # 屋顶
    draw.polygon([(40, 12), (12, 38), (68, 38)], fill=color)
    # 主体
    draw.rectangle([(20, 38), (60, 68)], fill=color)
    # 门 (镂空效果用透明色)
    draw.rectangle([(34, 48), (46, 68)], fill=TRANSPARENT)

def draw_transfer(draw, color):
    # 书本: 打开的书
    # 左页
    draw.polygon([(12, 20), (38, 26), (38, 62), (12, 56)], fill=color)
    # 右页
    draw.polygon([(68, 20), (42, 26), (42, 62), (68, 56)], fill=color)
    # 书脊
    draw.line([(40, 26), (40, 62)], fill=color, width=2)

def draw_grad(draw, color):
    # 学士帽: 菱形帽顶 + 矩形帽身 + 流苏
    # 帽顶 (菱形)
    draw.polygon([(40, 14), (66, 28), (40, 42), (14, 28)], fill=color)
    # 帽身
    draw.rectangle([(28, 42), (52, 54)], fill=color)
    # 流苏
    draw.line([(58, 28), (58, 44)], fill=color, width=3)
    draw.ellipse([(54, 42), (62, 50)], fill=color)

def draw_campus(draw, color):
    # 建筑: 两个矩形 + 窗户
    # 左楼
    draw.rectangle([(12, 30), (36, 68)], fill=color)
    # 右楼
    draw.rectangle([(40, 22), (68, 68)], fill=color)
    # 窗户 (透明)
    for x in [18, 26]:
        for y in [38, 48, 58]:
            draw.rectangle([(x, y), (x+6, y+6)], fill=TRANSPARENT)
    for x in [46, 56]:
        for y in [30, 42, 54]:
            draw.rectangle([(x, y), (x+6, y+6)], fill=TRANSPARENT)

def draw_forum(draw, color):
    # 对话气泡
    # 主气泡 (圆角矩形)
    draw.rounded_rectangle([(12, 14), (68, 52)], radius=12, fill=color)
    # 尾巴 (三角形)
    draw.polygon([(24, 50), (32, 50), (22, 64)], fill=color)
    # 三个点 (透明圆)
    for cx in [28, 40, 52]:
        draw.ellipse([(cx-3, 30), (cx+3, 36)], fill=TRANSPARENT)

def draw_checklist(draw, color):
    # 剪贴板清单: 板身 + 顶部夹子 + 三行(复选框 + 横线)
    # 板身
    draw.rounded_rectangle([(14, 18), (66, 70)], radius=8, fill=color)
    # 顶部夹子
    draw.rounded_rectangle([(32, 8), (48, 22)], radius=4, fill=color)
    # 三行内容 (透明镂空)
    for y in (34, 46, 58):
        draw.rounded_rectangle([(23, y - 5), (33, y + 5)], radius=2, fill=TRANSPARENT)
        draw.rounded_rectangle([(39, y - 3), (57, y + 3)], radius=2, fill=TRANSPARENT)

ICONS = [
    ("home", draw_home),
    ("transfer", draw_transfer),
    ("grad", draw_grad),
    ("campus", draw_campus),
    ("forum", draw_forum),
    ("checklist", draw_checklist),
]

print("Generating tabBar icons...")
for name, func in ICONS:
    create_icon(func, GRAY, f"{name}.png")
    create_icon(func, RED, f"{name}-active.png")

print(f"\nDone! 10 icons generated in {OUTPUT_DIR}")

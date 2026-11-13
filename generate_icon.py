import math
import os
import subprocess
from PIL import Image, ImageDraw, ImageFilter

def create_mac_icon():
    os.makedirs("build", exist_ok=True)
    size = 1024
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    
    # macOS squircle radius for 1024x1024 is approximately 224px, inset by ~80px for standard margin
    inset = 80
    box_size = size - (inset * 2) # 864x864
    radius = 190
    
    # Background layer for squircle
    bg = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    bg_draw = ImageDraw.Draw(bg)
    
    # Draw soft drop shadow for the squircle
    shadow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    shadow_draw = ImageDraw.Draw(shadow)
    shadow_draw.rounded_rectangle(
        [inset, inset + 20, inset + box_size, inset + 20 + box_size],
        radius=radius,
        fill=(0, 0, 0, 140)
    )
    shadow = shadow.filter(ImageFilter.GaussianBlur(35))
    img.alpha_composite(shadow)
    
    # Gradient background: Deep Midnight Indigo -> Royal Violet -> Slate
    # Pre-render gradient on full squircle
    grad = Image.new("RGBA", (box_size, box_size), (0, 0, 0, 0))
    for y in range(box_size):
        for x in range(box_size):
            t = (x * 0.4 + y * 0.6) / box_size
            r = int(15 * (1 - t) + 120 * t * 0.2 + 30 * t)
            g = int(23 * (1 - t) + 40 * t * 0.3 + 27 * t)
            b = int(42 * (1 - t) + 220 * t * 0.6 + 75 * t)
            grad.putpixel((x, y), (r, g, b, 255))
            
    # Mask squircle
    mask = Image.new("L", (box_size, box_size), 0)
    mask_draw = ImageDraw.Draw(mask)
    mask_draw.rounded_rectangle([0, 0, box_size, box_size], radius=radius, fill=255)
    
    # Paste gradient using mask
    img.paste(grad, (inset, inset), mask)
    
    # Add subtle border highlight
    border_draw = ImageDraw.Draw(img)
    border_draw.rounded_rectangle(
        [inset, inset, inset + box_size, inset + box_size],
        radius=radius,
        outline=(165, 180, 252, 60),
        width=3
    )
    
    # Now draw the stylized QR Symbol
    qr_layer = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    qr_draw = ImageDraw.Draw(qr_layer)
    
    # Center QR content in the squircle
    # QR area: roughly 520x520 px
    cx = size // 2
    cy = size // 2 - 10
    qr_w = 480
    left = cx - qr_w // 2
    top = cy - qr_w // 2
    
    # Colors: vibrant gradient or electric cyan / violet
    cyan = (56, 189, 248, 255)
    violet = (168, 85, 247, 255)
    pink = (244, 63, 94, 255)
    white = (255, 255, 255, 255)
    
    def draw_finder_pattern(bx, by, s):
        # Outer rounded box
        qr_draw.rounded_rectangle([bx, by, bx + s, by + s], radius=s//4, fill=violet)
        # Inner clear box
        gap = s * 0.22
        qr_draw.rounded_rectangle([bx + gap, by + gap, bx + s - gap, by + s - gap], radius=s//6, fill=(15, 23, 42, 255))
        # Inner solid dot
        inner_gap = s * 0.34
        qr_draw.rounded_rectangle([bx + inner_gap, by + inner_gap, bx + s - inner_gap, by + s - inner_gap], radius=s//8, fill=cyan)
        
    eye_size = 140
    # Top Left Eye
    draw_finder_pattern(left, top, eye_size)
    # Top Right Eye
    draw_finder_pattern(left + qr_w - eye_size, top, eye_size)
    # Bottom Left Eye
    draw_finder_pattern(left, top + qr_w - eye_size, eye_size)
    
    # Draw matrix dots in grid
    dot_size = 28
    gap = 14
    step = dot_size + gap
    
    # Fill interesting pattern of QR data dots
    import random
    random.seed(42) # Consistent look
    
    grid_cols = qr_w // step
    for gx in range(grid_cols):
        for gy in range(grid_cols):
            x = left + gx * step
            y = top + gy * step
            
            # Avoid the 3 eyes
            in_tl = (x < left + eye_size + 20 and y < top + eye_size + 20)
            in_tr = (x > left + qr_w - eye_size - 20 and y < top + eye_size + 20)
            in_bl = (x < left + eye_size + 20 and y > top + qr_w - eye_size - 20)
            in_center = (abs(gx - grid_cols//2) <= 2 and abs(gy - grid_cols//2) <= 2)
            
            if not in_tl and not in_tr and not in_bl and not in_center:
                if random.random() > 0.42:
                    # Color interpolation from cyan (top-left) to pink (bottom-right)
                    ratio = (gx + gy) / (grid_cols * 2)
                    cr = int(56 * (1 - ratio) + 244 * ratio)
                    cg = int(189 * (1 - ratio) + 63 * ratio)
                    cb = int(248 * (1 - ratio) + 94 * ratio)
                    qr_draw.rounded_rectangle([x, y, x + dot_size, y + dot_size], radius=8, fill=(cr, cg, cb, 240))
                    
    # Draw Center Glowing Emblem / Scanner badge
    center_box_size = 130
    c_left = cx - center_box_size // 2
    c_top = cy - center_box_size // 2
    
    # Glow under emblem
    emblem_glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    eg_draw = ImageDraw.Draw(emblem_glow)
    eg_draw.rounded_rectangle(
        [c_left - 15, c_top - 15, c_left + center_box_size + 15, c_top + center_box_size + 15],
        radius=40,
        fill=(236, 72, 153, 180)
    )
    emblem_glow = emblem_glow.filter(ImageFilter.GaussianBlur(20))
    img.alpha_composite(emblem_glow)
    
    # Emblem background: clean white / dark card
    qr_draw.rounded_rectangle(
        [c_left, c_top, c_left + center_box_size, c_top + center_box_size],
        radius=32,
        fill=(255, 255, 255, 255)
    )
    
    # Emblem Icon: Stylized Lightning / Star / QR Pro mark
    star_draw = ImageDraw.Draw(qr_layer)
    # Draw small lightning / dynamic link symbol in vibrant gradient
    p1 = (cx, cy - 35)
    p2 = (cx - 20, cy + 5)
    p3 = (cx - 3, cy + 5)
    p4 = (cx - 15, cy + 35)
    p5 = (cx + 20, cy - 5)
    p6 = (cx + 3, cy - 5)
    star_draw.polygon([p1, p2, p3, p4, p5, p6], fill=(124, 58, 237, 255))
    
    # Composite QR layer
    img.alpha_composite(qr_layer)
    
    # Save master 1024x1024 png
    img.save("build/icon.png")
    print("Created build/icon.png (1024x1024)")
    
    # Create iconset for iconutil
    iconset_dir = "build/icon.iconset"
    os.makedirs(iconset_dir, exist_ok=True)
    
    sizes = [
        (16, 1), (16, 2),
        (32, 1), (32, 2),
        (128, 1), (128, 2),
        (256, 1), (256, 2),
        (512, 1), (512, 2)
    ]
    
    for base, scale in sizes:
        dim = base * scale
        resized = img.resize((dim, dim), Image.Resampling.LANCZOS)
        name = f"icon_{base}x{base}.png" if scale == 1 else f"icon_{base}x{base}@2x.png"
        resized.save(os.path.join(iconset_dir, name))
        
    # Run iconutil to produce AppIcon.icns
    subprocess.run(["iconutil", "-c", "icns", iconset_dir, "-o", "build/icon.icns"], check=True)
    print("Created build/icon.icns successfully!")

if __name__ == "__main__":
    create_mac_icon()

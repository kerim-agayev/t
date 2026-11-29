# yesil-kazak: poz prompt'ları

**Kullanım:** ChatGPT veya Gemini uygulamasında her istekte `karakter.png` dosyasını ekle, **tek prompt = tek görsel**. İndirdiğin dosyayı aşağıdaki adla `pozlar/` klasörüne koy.

**Kabul etmeden bak:** aynı yüz, saç, yeşil kazak, gri pantolon, ayakkabı · parmak sayısı doğru · tam boy, ayaklar kadrajda · düz beyaz zemin, yazı yok. Tutmuyorsa şunu yaz: `Keep the character exactly like the attached image: same face, hair, clothes, proportions and line style.`

## 1. Yürüyüş (yandan, 4 kare): gerçek adım için
`pozlar/yuru1.png`
```
Same character as the attached image, same line style and colours, same body proportions. Full body, plain white background, portrait 2:3, one image, no text. Pose: strict side view facing right, walking, right foot stepping far forward with heel touching the ground, left foot far back, arms swinging opposite to the legs.
```
`pozlar/yuru2.png`
```
Same character as the attached image, same line style and colours, same body proportions. Full body, plain white background, portrait 2:3, one image, no text. Pose: strict side view facing right, walking, standing on the right leg, left leg bent and passing next to it, arms close to the body.
```
`pozlar/yuru3.png`
```
Same character as the attached image, same line style and colours, same body proportions. Full body, plain white background, portrait 2:3, one image, no text. Pose: strict side view facing right, walking, left foot stepping far forward with heel touching the ground, right foot far back, arms swinging opposite to the legs.
```
`pozlar/yuru4.png`
```
Same character as the attached image, same line style and colours, same body proportions. Full body, plain white background, portrait 2:3, one image, no text. Pose: strict side view facing right, walking, standing on the left leg, right leg bent and passing next to it, arms close to the body.
```

## 2. Duygu ve hareket
`pozlar/dusunen.png`
```
Same character as the attached image, same line style and colours, same body proportions. Full body, plain white background, portrait 2:3, one image, no text. Pose: three-quarter view, thinking with one hand on the chin, eyes looking up.
```
`pozlar/saskin.png`
```
Same character as the attached image, same line style and colours, same body proportions. Full body, plain white background, portrait 2:3, one image, no text. Pose: three-quarter view, surprised, raised eyebrows, mouth open, both hands raised and clear of the body.
```
`pozlar/gosteren.png`
```
Same character as the attached image, same line style and colours, same body proportions. Full body, plain white background, portrait 2:3, one image, no text. Pose: three-quarter view, pointing to the right with a fully extended arm, curious smile.
```
`pozlar/uzgun.png`
```
Same character as the attached image, same line style and colours, same body proportions. Full body, plain white background, portrait 2:3, one image, no text. Pose: three-quarter view, disappointed, shoulders dropped, hands in pockets.
```
`pozlar/oturan.png`
```
Same character as the attached image, same line style and colours, same body proportions. Full body, plain white background, landscape 3:2, one image, no text. Pose: side view, sitting on a simple chair at a small desk, writing.
```

## Yeni karakter gerekirse
```
Original cartoon character for an educational video. Loose hand-drawn black ink line art with varying line weight, light grey shading, one accent colour (<colour> <clothing>), plain white background. <age, hair, face, build>. Full body, three-quarter view, relaxed standing pose, portrait 2:3. No text.
```
Her yeni karakter ayrı klasör: `t/karakterler/<ad>/karakter.png`.

**Not:** motor şu an tek duruşu canlandırıyor. Yürüyüş kareleri ve yeni pozlar gelince kare değiştirme eklenip her poz için ölçüm yapılacak.

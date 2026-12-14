# Haftalık mühendislik raporu

Ekip incelemesi için hazırlanmıştır. Bu örnek tek bir A4 düzeni kullanır ve PDF içinde belge metnini seçilebilir tutar.

## Bu haftaki ilerleme

- [x] Sürüm kontrol listesini incele
- [x] Belgeleri tamamla
- [ ] Son raporu paylaş

| Alan | Durum | Sonraki adım |
| --- | --- | --- |
| Belgeler | Hazır | Ekip ile incele |
| İşleme | Hazır | PDF'yi kontrol et |
| Sürüm | Devam ediyor | Kontrol listesini onayla |

## Teslim akışı

```mermaid
flowchart LR
  Notes[Markdown notları] --> Report[A4 rapor]
  Report --> Review[Her sayfayı incele]
  Review --> PDF[PDF kaydet]
```

## Küçük bir hesaplama

Toplam $b$ öğeden $a$ tanesi tamamlandıysa tamamlanma oranı:

$$
r = \frac{a}{b}
$$

## Kod örneği

```javascript
const report = {
  title: "Haftalık mühendislik raporu",
  status: "İncelemeye hazır"
};
console.log(report.title);
```

> Bu örneği kendi notlarınızla güncelleyin ve paylaşmadan önce çıktıyı inceleyin.

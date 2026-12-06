# Sekîne

**İç huzurun rehberi.** Tezhip esintili, yumuşak tonlarda bir manevi danışmanlık uygulaması.

React + Vite ile geliştirildi.

## Özellikler

- **Ana sayfa:** Günün hikmeti, bugünün tavsiyesi ve sohbete hızlı geçiş
- **Sohbet:** Kur'an ve Sünnet ışığında, şefkatli ve yargılamayan bir üslupla manevi destek veren yapay zekâ rehberi (Claude)
- **Destek:** Vesvese ve dini takıntılar, kaygı ve tevekkül, hüzün ve kayıp, suçluluk ve tevbe konularında rehber içerikler
- **Dualar:** Sabah, sıkıntı anı, vesveseye karşı, gönül ferahlığı, yemek sonrası ve uyku duaları
- **Zikir:** Sayaçlı zikirmatik (Sübhânallah, Elhamdülillâh, Allâhü Ekber, Estağfirullah, Salavât)
- **Şükür defteri:** Gün içinde şükredilen şeylerin not edildiği kişisel defter

## Sorumlu yapay zekâ ilkeleri

Sohbet rehberi şu sınırlarla çalışacak şekilde yönlendirildi:
- Fetva vermez; fıkhî sorularda müftülüğe veya Diyanet'e yönlendirir.
- Terapist ya da doktor değildir, teşhis koymaz.
- Dini takıntıda tekrar ve kontrol davranışlarını teşvik etmez; gerekirse ruh sağlığı uzmanına başvurmayı önerir.
- Kendine zarar verme düşüncesi sezildiğinde profesyonel ve acil desteği (112) önerir.
- Mezhep tartışmasına girmez, uydurma kaynak vermez.

## Çalıştırma

```bash
npm install
npm run dev
```

> **Not:** Sohbet bölümü Anthropic API'sine doğrudan, API anahtarı olmadan istek atar. Bu yapı yalnızca claude.ai artifact ortamında çalışır. Yerelde ya da canlı bir sitede sohbeti çalıştırmak için isteği, API anahtarını güvenle saklayan küçük bir sunucu (backend) üzerinden yapmak gerekir. API anahtarını hiçbir zaman istemci (frontend) koduna koymayın.

## Teknolojiler

React 19 · Vite · Claude API

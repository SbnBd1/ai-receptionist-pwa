# AI Receptionist — PWA

এটা একই AI Receptionist project-এর আলাদা installable PWA package। Wabi অ্যাপের ভেতরে থাকা version-এর পাশাপাশি এটা browser-এ host করে iPhone Home Screen-এ নেওয়া যায়।

## iPhone-এ install
1. HTTPS লিংকে (যেমন GitHub Pages) Safari-তে এই পাতা খোলো।
2. নিচের Share বাটন চাপো।
3. **Add to Home Screen** → **Add**।
4. Home Screen-এর icon থেকে খুলবে; একবার load হলে offline shell (service worker cache) কাজ করবে।

এটা native App Store অ্যাপ (`.ipa`) নয় — iPhone-এ PWA এভাবেই Safari থেকে install হয়।

## Host করা (GitHub Pages)
1. এই folder-এর সব ফাইল একটি GitHub repository-তে upload করো।
2. Repository → Settings → Pages → Deploy from branch (`main`, `/root`)।
3. দেওয়া `https://<user>.github.io/<repo>/` লিংক iPhone Safari-তে খোলো।

## সীমা
- এখন pilot/demo: আসল website widget, payment, WhatsApp যুক্ত নয়।
- তথ্য guest-এর device-এ (localStorage) থাকে; আসল ব্যবসার জন্য shared backend লাগবে।

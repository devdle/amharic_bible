 require("dotenv").config();
const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");

// path to your individual_books folder
const BOOKS_DIR = "C:\\Users\\dilay\\projects\\amharic-bible-json\\individual_books";

const BOOK_FILES = [
    { number: 1,  title: "ኦሪት ዘፍጥረት",           file: "01_ኦሪት ዘፍጥረት.json" },
    { number: 2,  title: "ኦሪት ዘጸአት",             file: "02_ኦሪት ዘጸአት.json" },
    { number: 3,  title: "ኦሪት ዘሌዋውያን",           file: "03_ኦሪት ዘሌዋውያን.json" },
    { number: 4,  title: "ኦሪት ዘኍልቍ",             file: "04_ኦሪት ዘኍልቍ.json" },
    { number: 5,  title: "ኦሪት ዘዳግም",             file: "05_ኦሪት ዘዳግም.json" },
    { number: 6,  title: "መጽሐፈ ኢያሱ",             file: "06_መጽሐፈ ኢያሱ ወልደ ነዌ.json" },
    { number: 7,  title: "መጽሐፈ መሣፍንት",           file: "07_መጽሐፈ መሣፍንት.json" },
    { number: 8,  title: "መጽሐፈ ሩት",              file: "08_መጽሐፈ ሩት.json" },
    { number: 9,  title: "መጽሐፈ ሳሙኤል ቀዳማዊ",      file: "09_መጽሐፈ ሳሙኤል ቀዳማዊ.json" },
    { number: 10, title: "መጽሐፈ ሳሙኤል ካልዕ",       file: "10_መጽሐፈ ሳሙኤል ካል.json" },
    { number: 11, title: "መጽሐፈ ነገሥት ቀዳማዊ",      file: "11_መጽሐፈ ነገሥት ቀዳማዊ።.json" },
    { number: 12, title: "መጽሐፈ ነገሥት ካልዕ",       file: "12_መጽሐፈ ነገሥት ካልዕ።.json" },
    { number: 13, title: "መጽሐፈ ዜና መዋዕል ቀዳማዊ",   file: "13_መጽሐፈ ዜና መዋዕል ቀዳማዊ።.json" },
    { number: 14, title: "መጽሐፈ ዜና መዋዕል ካልዕ",    file: "14_መጽሐፈ ዜና መዋዕል ካልዕ።.json" },
    { number: 15, title: "መጽሐፈ ዕዝራ",             file: "15_መጽሐፈ ዕዝራ።.json" },
    { number: 16, title: "መጽሐፈ ነህምያ",            file: "16_መጽሐፈ ነህምያ።.json" },
    { number: 17, title: "መጽሐፈ አስቴር",            file: "17_መጽሐፈ አስቴር።.json" },
    { number: 18, title: "መጽሐፈ ኢዮብ",             file: "18_መጽሐፈ ኢዮብ።.json" },
    { number: 19, title: "መዝሙረ ዳዊት",             file: "19_መዝሙረ ዳዊት.json" },
    { number: 20, title: "መጽሐፈ ምሳሌ",             file: "20_መጽሐፈ ምሳሌ.json" },
    { number: 21, title: "መጽሐፈ መክብብ",            file: "21_መጽሐፈ መክብብ.json" },
    { number: 22, title: "መኃልየ መኃልይ",            file: "22_መኃልየ መኃልይ ዘሰሎሞን.json" },
    { number: 23, title: "ትንቢተ ኢሳይያስ",           file: "23_ትንቢተ ኢሳይያስ.json" },
    { number: 24, title: "ትንቢተ ኤርምያስ",           file: "24_ትንቢተ ኤርምያስ.json" },
    { number: 25, title: "ሰቆቃው ኤርምያስ",           file: "25_ሰቆቃው ኤርምያስ.json" },
    { number: 26, title: "ትንቢተ ሕዝቅኤል",           file: "26_ትንቢተ ሕዝቅኤል.json" },
    { number: 27, title: "ትንቢተ ዳንኤል",            file: "27_ትንቢተ ዳንኤል.json" },
    { number: 28, title: "ትንቢተ ሆሴዕ",             file: "28_ትንቢተ ሆሴዕ.json" },
    { number: 29, title: "ትንቢተ ኢዮኤል",            file: "29_ትንቢተ ኢዮኤል.json" },
    { number: 30, title: "ትንቢተ አሞጽ",             file: "30_ትንቢተ አሞጽ.json" },
    { number: 31, title: "ትንቢተ አብድዩ",            file: "31_ትንቢተ አብድዩ.json" },
    { number: 32, title: "ትንቢተ ዮናስ",             file: "32_ትንቢተ ዮናስ.json" },
    { number: 33, title: "ትንቢተ ሚክያስ",            file: "33_ትንቢተ ሚክያስ.json" },
    { number: 34, title: "ትንቢተ ናሆም",             file: "34_ትንቢተ ናሆም.json" },
    { number: 35, title: "ትንቢተ ዕንባቆም",           file: "35_ትንቢተ ዕንባቆም.json" },
    { number: 36, title: "ትንቢተ ሶፎንያስ",           file: "36_ትንቢተ ሶፎንያስ.json" },
    { number: 37, title: "ትንቢተ ሐጌ",              file: "37_ትንቢተ ሐጌ.json" },
    { number: 38, title: "ትንቢተ ዘካርያስ",           file: "38_ትንቢተ ዘካርያስ.json" },
    { number: 39, title: "ትንቢተ ሚልክያ",            file: "39_ትንቢተ ሚልክያ.json" },
    { number: 40, title: "የማቴዎስ ወንጌል",           file: "40_የማቴዎስ ወንጌል.json" },
    { number: 41, title: "የማርቆስ ወንጌል",           file: "41_የማርቆስ ወንጌል.json" },
    { number: 42, title: "የሉቃስ ወንጌል",            file: "42_የሉቃስ ወንጌል.json" },
    { number: 43, title: "የዮሐንስ ወንጌል",           file: "43_የዮሐንስ ወንጌል.json" },
    { number: 44, title: "የሐዋርያት ሥራ",            file: "44_የሐዋርያት ሥራ.json" },
    { number: 45, title: "ወደ ሮሜ ሰዎች",            file: "45_ወደ ሮሜ ሰዎች.json" },
    { number: 46, title: "1ኛ ወደ ቆሮንቶስ",          file: "46_1ኛ ወደ ቆሮንቶስ ሰዎች.json" },
    { number: 47, title: "2ኛ ወደ ቆሮንቶስ",          file: "47_2ኛ ወደ ቆሮንቶስ ሰዎች.json" },
    { number: 48, title: "ወደ ገላትያ ሰዎች",          file: "48_ወደ ገላትያ ሰዎች.json" },
    { number: 49, title: "ወደ ኤፌሶን ሰዎች",          file: "49_ወደ ኤፌሶን ሰዎች.json" },
    { number: 50, title: "ወደ ፊልጵስዩስ",            file: "50_ወደ ፊልጵስዩስ ሰዎች.json" },
    { number: 51, title: "ወደ ቆላስይስ",             file: "51_ወደ ቆላስይስ ሰዎች.json" },
    { number: 52, title: "1ኛ ወደ ተሰሎንቄ",          file: "52_1ኛ ወደ ተሰሎንቄ ሰዎች.json" },
    { number: 53, title: "2ኛ ወደ ተሰሎንቄ",          file: "53_2ኛ ወደ ተሰሎንቄ ሰዎች.json" },
    { number: 54, title: "1ኛ ወደ ጢሞቴዎስ",          file: "54_1ኛ ወደ ጢሞቴዎስ.json" },
    { number: 55, title: "2ኛ ወደ ጢሞቴዎስ",          file: "55_2ኛ ወደ ጢሞቴዎስ.json" },
    { number: 56, title: "ወደ ቲቶ",                file: "56_ወደ ቲቶ.json" },
    { number: 57, title: "ወደ ፊልሞና",              file: "57_ወደ ፊልሞና.json" },
    { number: 58, title: "ወደ ዕብራውያን",            file: "58_ወደ ዕብራውያን.json" },
    { number: 59, title: "የያዕቆብ መልእክት",          file: "59_የያዕቆብ መልእክት.json" },
    { number: 60, title: "1ኛ የጴጥሮስ",             file: "60_1ኛ የጴጥሮስ መልእክት.json" },
    { number: 61, title: "2ኛ የጴጥሮስ",             file: "61_2ኛ የጴጥሮስ መልእክት.json" },
    { number: 62, title: "1ኛ የዮሐንስ",             file: "62_1ኛ የዮሐንስ መልእክት.json" },
    { number: 63, title: "2ኛ የዮሐንስ",             file: "63_2ኛ የዮሐንስ መልእክት.json" },
    { number: 64, title: "3ኛ የዮሐንስ",             file: "64_3ኛ የዮሐንስ መልእክት.json" },
    { number: 65, title: "የይሁዳ መልእክት",           file: "65_የይሁዳ መልእክት.json" },
    { number: 66, title: "የዮሐንስ ራእይ",            file: "66_የዮሐንስ ራእይ.json" }
];

async function importData() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME
    });

    console.log("Connected to MySQL.");

    for (const bookInfo of BOOK_FILES) {
        // read the JSON file
        const filePath = path.join(BOOKS_DIR, bookInfo.file);
        const raw = fs.readFileSync(filePath, "utf8");
        const bookData = JSON.parse(raw);

        const totalChapters = bookData.chapters.length;

        // insert book
        const [bookResult] = await connection.execute(
            "INSERT INTO books (book_number, amharic_title, total_chapters) VALUES (?, ?, ?)",
            [bookInfo.number, bookInfo.title, totalChapters]
        );
        const bookId = bookResult.insertId;
        console.log(`Inserted book: ${bookInfo.title}`);

        for (const chapterData of bookData.chapters) {
            // insert chapter
            const [chapterResult] = await connection.execute(
                "INSERT INTO chapters (book_id, chapter_number) VALUES (?, ?)",
                [bookId, Number(chapterData.chapter)]
            );
            const chapterId = chapterResult.insertId;
            // insert verses
            for(const [index, verseText] of chapterData.verses.entries()) {
                if (verseText === "") continue;
                await connection.execute(
                    "INSERT INTO verses (chapter_id, verse_number, verse_text) VALUES (?, ?, ?)",
                    [chapterId, index + 1, verseText]
                );
            };
        }
    }

    console.log("Import complete!");
    await connection.end();
}   

importData().catch(console.error);


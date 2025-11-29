import React, { useState, useCallback } from 'react';

// Define the initial vocabulary list outside the component to prevent re-declaration on re-renders.
const initialVocabulary: { chinese: string; vietnamese: string }[] = [
  { chinese: '空儿', vietnamese: 'lúc rảnh rỗi' },
  { chinese: '的话', vietnamese: 'nếu, nếu như' },
  { chinese: '对话', vietnamese: 'đối thoại' },
  { chinese: '中文', vietnamese: 'tiếng Trung' },
  { chinese: '字幕', vietnamese: 'phụ đề' },
  { chinese: '大概', vietnamese: 'khoảng, đại khái' },
  { chinese: '意思', vietnamese: 'ý nghĩa' },
  { chinese: '肯定', vietnamese: 'khẳng định, chắc chắn' },
  { chinese: '恐怕', vietnamese: 'e rằng, sợ rằng' },
  { chinese: '为什么', vietnamese: 'tại sao' },
  { chinese: '受伤', vietnamese: 'bị thương' },
  { chinese: '俩', vietnamese: 'hai (người)' },
  { chinese: '座位', vietnamese: 'chỗ ngồi' },
  { chinese: '邀请', vietnamese: 'mời' },
  { chinese: '郊游', vietnamese: 'dã ngoại' },
  { chinese: '约', vietnamese: 'hẹn, ước' },
  { chinese: '长途', vietnamese: 'đường dài' },
  { chinese: '赶', vietnamese: 'đuổi kịp, vội' },
  { chinese: '约会', vietnamese: 'hẹn hò' },
  { chinese: '放心', vietnamese: 'yên tâm' },
  { chinese: '耽误', vietnamese: 'lỡ, làm chậm trễ' },
  { chinese: '脏', vietnamese: 'bẩn' },
  { chinese: '烫', vietnamese: 'nóng, bỏng' },
  { chinese: '忘', vietnamese: 'quên' },
  { chinese: '上闹钟', vietnamese: 'đặt báo thức' },
];


// Fisher-Yates shuffle algorithm to randomize the array.
const shuffleArray = (array: typeof initialVocabulary) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const App: React.FC = () => {
  // State to store the potentially shuffled list of vocabulary.
  const [vocabulary, setVocabulary] = useState(() => shuffleArray(initialVocabulary));
  // State to store the user's input for each word.
  const [inputs, setInputs] = useState<Record<string, string>>({});

  // Handler to update the input state when the user types.
  const handleInputChange = (chineseWord: string, value: string) => {
    setInputs(prev => ({
      ...prev,
      [chineseWord]: value,
    }));
  };

  // Handler for the "Làm lại" button.
  const handleRetry = useCallback(() => {
    // Shuffle the vocabulary and reset all inputs.
    setVocabulary(shuffleArray(initialVocabulary));
    setInputs({});
  }, []);

  return (
    // Main container with flex column layout to position header, main content, and footer.
    <div className="min-h-screen w-full bg-white p-4 box-border flex flex-col">
      {/* Header Section */}
      <header className="flex-shrink-0 mb-6 text-center">
        <h2 className="text-lg md:text-xl font-bold text-green-600 mt-1">
          Bài 25 Gõ Từ mới
        </h2>
      </header>

      {/* Main Content: Scrollable grid of vocabulary words */}
      <main className="flex-grow overflow-y-auto px-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1">
          {vocabulary.map((word) => {
            const currentInput = inputs[word.chinese] || '';
            let statusClass = 'border-gray-300 focus:border-orange-500 focus:ring-orange-500';
            
            // Determine the background color based on input correctness.
            if (currentInput.length > 0) {
              if (currentInput === word.chinese) {
                statusClass = 'bg-green-100 border-green-500 text-green-800'; // Light green for correct
              } else {
                statusClass = 'bg-red-100 border-red-500 text-red-800'; // Light red for incorrect
              }
            }

            return (
              <div key={word.chinese} className="px-2 flex flex-col items-center text-center">
                <p className="text-orange-500 font-semibold mb-1">{word.vietnamese}</p>
                <input
                  type="text"
                  value={currentInput}
                  onChange={(e) => handleInputChange(word.chinese, e.target.value)}
                  className={`w-full p-2 text-center text-2xl border-2 rounded-md transition-colors duration-200 ${statusClass} placeholder:text-xs`}
                  aria-label={`Gõ chữ Hán cho ${word.vietnamese}`}
                  placeholder="Nhập chữ Hán"
                />
              </div>
            );
          })}
        </div>
      </main>

      {/* Footer Section */}
      <footer className="flex justify-center items-center gap-4 flex-shrink-0 mt-6">
        <p className="text-xs font-bold text-orange-500">
          Tiếng Trung Bắc Hải
        </p>
        <button
          onClick={handleRetry}
          className="bg-orange-500 text-white font-bold py-1 px-2 rounded-md shadow-md hover:bg-orange-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-opacity-75 text-sm"
          aria-label="Làm lại bài tập và xáo trộn từ"
        >
          Làm lại
        </button>
      </footer>
    </div>
  );
};

export default App;
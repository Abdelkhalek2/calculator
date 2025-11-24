// 1. تحديد جميع الأزرار باستخدام الـ data-attributes

// الأرقام (0-9 والنقطة)
const numberButtons = document.querySelectorAll('[data-number]');
// العمليات الحسابية (+، -، *، ÷)
const operatorButtons = document.querySelectorAll('[data-operator]');
// زر يساوي (=)
const equalsButton = document.querySelector('[data-equals]');
// زر الحذف (DEL)
const deleteButton = document.querySelector('[data-delete]');
// زر مسح الكل (AC)
const allClearButton = document.querySelector('[data-all-clear]');

// شاشة العرض
const previousOperandTextElement = document.querySelector('[data-previous-operand]');
const currentOperandTextElement = document.querySelector('[data-current-operand]');

class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.clear(); // عند إنشاء الآلة الحاسبة، ابدأ بمسح الشاشة
    }

    // 1. مسح جميع محتويات الشاشة
    clear() {
        this.currentOperand = ''; // الرقم الحالي
        this.previousOperand = ''; // الرقم السابق
        this.operation = undefined; // العملية الحسابية المختارة
    }

    // 2. حذف آخر رقم
    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
    }

    // 3. إضافة رقم إلى الرقم الحالي
    appendNumber(number) {
        // منع إضافة أكثر من نقطة عشرية واحدة
        if (number === '.' && this.currentOperand.includes('.')) return;
        
        // تحويل الأرقام إلى نص وضمها
        this.currentOperand = this.currentOperand.toString() + number.toString();
    }

    // 4. اختيار العملية الحسابية
    chooseOperation(operation) {
        if (this.currentOperand === '') return; // لا تفعل شيئاً إذا كانت الشاشة فارغة

        // إذا كان هناك رقم سابق، قم بإجراء الحساب أولاً
        if (this.previousOperand !== '') {
            this.compute();
        }

        this.operation = operation; // تخزين العملية الجديدة
        this.previousOperand = this.currentOperand; // نقل الرقم الحالي إلى الرقم السابق
        this.currentOperand = ''; // تفريغ الشاشة للرقم التالي
    }

    // 5. تنفيذ العملية الحسابية
    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);

        if (isNaN(prev) || isNaN(current)) return; // توقف إذا كانت الأرقام غير صالحة

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '÷':
                computation = prev / current;
                break;
            default:
                return;
        }

        this.currentOperand = computation; // وضع النتيجة في الشاشة الحالية
        this.operation = undefined;
        this.previousOperand = '';
    }

    // 6. تحديث شاشة العرض
    updateDisplay() {
        this.currentOperandTextElement.innerText = this.currentOperand;
        // عرض الرقم السابق والعملية في السطر العلوي
        if (this.operation != null) {
            this.previousOperandTextElement.innerText =
                `${this.previousOperand} ${this.operation}`;
        } else {
            this.previousOperandTextElement.innerText = '';
        }
    }
}

// إنشاء نسخة جديدة من الآلة الحاسبة
const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement);

// ربط الأزرار بالدوال:

// 1. أزرار الأرقام
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.innerText);
        calculator.updateDisplay();
    });
});

// 2. أزرار العمليات
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.innerText);
        calculator.updateDisplay();
    });
});

// 3. زر يساوي (=)
equalsButton.addEventListener('click', button => {
    calculator.compute();
    calculator.updateDisplay();
});

// 4. زر مسح الكل (AC)
allClearButton.addEventListener('click', button => {
    calculator.clear();
    calculator.updateDisplay();
});

// 5. زر الحذف (DEL)
deleteButton.addEventListener('click', button => {
    calculator.delete();
    calculator.updateDisplay();
});
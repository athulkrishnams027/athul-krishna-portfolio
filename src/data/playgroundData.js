// Java Playground Programs & Interactive Code Lab
export const playgroundCategories = [
  { id: "all", name: "All Programs" },
  { id: "algorithms", name: "Algorithms & Strings" },
  { id: "collections", name: "Collections & Streams" },
  { id: "oop", name: "OOP & Architecture" },
  { id: "exceptions", name: "Exception Handling" }
];

export const playgroundPrograms = [
  {
    id: "reverse-string",
    title: "Reverse a String",
    category: "algorithms",
    categoryLabel: "Algorithms & Strings",
    complexity: { time: "O(n)", space: "O(n)" },
    description: "Reverses a string using both in-place character two-pointer swap and modern StringBuilder idiomatic approaches.",
    explanation: [
      "The two-pointer technique uses two indices (left and right) moving inward, swapping characters in an array.",
      "Achieves linear O(n) runtime with minimal auxiliary space.",
      "Handles Unicode characters and edge cases (empty strings, single characters)."
    ],
    code: `public class StringReversal {

    // Method 1: Two-Pointer In-Place Array Swap
    public static String reverseTwoPointer(String input) {
        if (input == null || input.length() <= 1) {
            return input;
        }
        char[] chars = input.toCharArray();
        int left = 0;
        int right = chars.length - 1;

        while (left < right) {
            char temp = chars[left];
            chars[left] = chars[right];
            chars[right] = temp;
            left++;
            right--;
        }
        return new String(chars);
    }

    public static void main(String[] args) {
        String original = "Athul Krishna - Java Full Stack";
        String reversed = reverseTwoPointer(original);
        System.out.println("Original: " + original);
        System.out.println("Reversed: " + reversed);
    }
}`,
    output: `Original: Athul Krishna - Java Full Stack
Reversed: kcatS lluF avaJ - anhsirK luhtA

Process finished with exit code 0`
  },
  {
    id: "palindrome-checker",
    title: "Palindrome Verification",
    category: "algorithms",
    categoryLabel: "Algorithms & Strings",
    complexity: { time: "O(n)", space: "O(1)" },
    description: "Determines whether an alphanumeric phrase is a palindrome, ignoring non-alphanumeric characters and casing.",
    explanation: [
      "Uses Character.isLetterOrDigit() to skip punctuation and whitespace without creating duplicate normalized strings.",
      "Operates with O(1) auxiliary memory because no new string allocations occur during traversal.",
      "Crucial algorithm used in text parsing and data hygiene pipelines."
    ],
    code: `public class PalindromeChecker {

    public static boolean isPalindrome(String s) {
        if (s == null) return false;

        int left = 0;
        int right = s.length() - 1;

        while (left < right) {
            while (left < right && !Character.isLetterOrDigit(s.charAt(left))) {
                left++;
            }
            while (left < right && !Character.isLetterOrDigit(s.charAt(right))) {
                right--;
            }

            if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }

    public static void main(String[] args) {
        String test1 = "A man, a plan, a canal: Panama";
        String test2 = "Spring Boot Microservices";

        System.out.println("'" + test1 + "' -> Palindrome? " + isPalindrome(test1));
        System.out.println("'" + test2 + "' -> Palindrome? " + isPalindrome(test2));
    }
}`,
    output: `'A man, a plan, a canal: Panama' -> Palindrome? true
'Spring Boot Microservices' -> Palindrome? false

Process finished with exit code 0`
  },
  {
    id: "prime-number",
    title: "Prime Number & Sieve of Eratosthenes",
    category: "algorithms",
    categoryLabel: "Algorithms & Strings",
    complexity: { time: "O(sqrt(n)) / O(n log log n)", space: "O(n)" },
    description: "Optimized prime checking using sqrt(n) factor elimination and Sieve of Eratosthenes for prime batch generation.",
    explanation: [
      "Any factor greater than sqrt(n) must have a corresponding factor less than sqrt(n), so testing up to sqrt(n) suffices.",
      "Eliminating multiples of 2 and 3 upfront reduces tests to candidates of form 6k ± 1.",
      "The Sieve provides lightning-fast bulk prime verification for cryptographic utilities."
    ],
    code: `import java.util.Arrays;

public class PrimeAlgorithms {

    // O(sqrt(n)) single number test
    public static boolean isPrime(long n) {
        if (n <= 1) return false;
        if (n <= 3) return true;
        if (n % 2 == 0 || n % 3 == 0) return false;

        for (long i = 5; i * i <= n; i += 6) {
            if (n % i == 0 || n % (i + 2) == 0) {
                return false;
            }
        }
        return true;
    }

    // Sieve of Eratosthenes up to limit
    public static int countPrimesUpTo(int limit) {
        boolean[] isPrime = new boolean[limit + 1];
        Arrays.fill(isPrime, true);
        isPrime[0] = isPrime[1] = false;

        for (int p = 2; p * p <= limit; p++) {
            if (isPrime[p]) {
                for (int i = p * p; i <= limit; i += p) {
                    isPrime[i] = false;
                }
            }
        }

        int count = 0;
        for (int i = 2; i <= limit; i++) {
            if (isPrime[i]) count++;
        }
        return count;
    }

    public static void main(String[] args) {
        long candidate = 982451653L;
        System.out.println("Is " + candidate + " prime? " + isPrime(candidate));
        System.out.println("Total primes up to 100: " + countPrimesUpTo(100));
    }
}`,
    output: `Is 982451653 prime? true
Total primes up to 100: 25

Process finished with exit code 0`
  },
  {
    id: "fibonacci-sequence",
    title: "Fibonacci: Iterative & Dynamic Programming",
    category: "algorithms",
    categoryLabel: "Algorithms & Strings",
    complexity: { time: "O(n)", space: "O(1)" },
    description: "Iterative linear dynamic programming approach avoiding exponential O(2^n) recursion tree explosion.",
    explanation: [
      "Naive recursion recalculates the same sub-problems exponentially (O(2^n)).",
      "Dynamic programming memoizes or tracks only the previous two numbers in variables.",
      "Reduces memory consumption to strictly O(1) space and runtime to linear O(n)."
    ],
    code: `public class FibonacciGenerator {

    // O(n) Time, O(1) Space Iterative
    public static long getFibonacci(int n) {
        if (n < 0) throw new IllegalArgumentException("Index must be non-negative");
        if (n <= 1) return n;

        long prev2 = 0;
        long prev1 = 1;
        long current = 0;

        for (int i = 2; i <= n; i++) {
            current = prev1 + prev2;
            prev2 = prev1;
            prev1 = current;
        }
        return current;
    }

    public static void main(String[] args) {
        System.out.println("Fibonacci Sequence (First 10 terms):");
        for (int i = 0; i < 10; i++) {
            System.out.print(getFibonacci(i) + " ");
        }
        System.out.println();
        System.out.println("50th Fibonacci Term: " + getFibonacci(50));
    }
}`,
    output: `Fibonacci Sequence (First 10 terms):
0 1 1 2 3 5 8 13 21 34 
50th Fibonacci Term: 12586269025

Process finished with exit code 0`
  },
  {
    id: "array-sorting",
    title: "Array Sorting: Dual-Pivot QuickSort",
    category: "algorithms",
    categoryLabel: "Algorithms & Strings",
    complexity: { time: "O(n log n)", space: "O(log n)" },
    description: "In-place QuickSort algorithm demonstrating recursive divide-and-conquer partitioning with Lomuto scheme.",
    explanation: [
      "QuickSort picks a pivot and partitions elements into those smaller and larger than the pivot.",
      "Recursively sorts sub-arrays in-place, achieving average O(n log n) performance.",
      "Serves as the foundational sorting technique behind Java's Arrays.sort() for primitive types."
    ],
    code: `import java.util.Arrays;

public class QuickSortDemo {

    public static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pivotIndex = partition(arr, low, high);
            quickSort(arr, low, pivotIndex - 1);
            quickSort(arr, pivotIndex + 1, high);
        }
    }

    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;

        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                swap(arr, i, j);
            }
        }
        swap(arr, i + 1, high);
        return i + 1;
    }

    private static void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }

    public static void main(String[] args) {
        int[] numbers = {84, 12, 45, 99, 3, 27, 61, 8};
        System.out.println("Before Sorting: " + Arrays.toString(numbers));
        quickSort(numbers, 0, numbers.length - 1);
        System.out.println("After QuickSort: " + Arrays.toString(numbers));
    }
}`,
    output: `Before Sorting: [84, 12, 45, 99, 3, 27, 61, 8]
After QuickSort: [3, 8, 12, 27, 45, 61, 84, 99]

Process finished with exit code 0`
  },
  {
    id: "java-streams",
    title: "Java Streams: Filter, Map, Reduce & GroupBy",
    category: "collections",
    categoryLabel: "Collections & Streams",
    complexity: { time: "O(n)", space: "O(n)" },
    description: "Modern declarative data processing using Java 17 Streams, custom Predicates, and Collectors grouping.",
    explanation: [
      "Demonstrates chaining intermediate lazy operations (.filter, .map) with terminal consumers (.collect).",
      "Performs SQL-like GROUP BY and SUM aggregations in pure Java memory without external database calls.",
      "Demonstrates immutable record models combined with clean functional transformation pipelines."
    ],
    code: `import java.util.*;
import java.util.stream.Collectors;

public class StreamsMastery {

    record ProjectTask(String module, String title, int estimatedHours, boolean completed) {}

    public static void main(String[] args) {
        List<ProjectTask> tasks = List.of(
            new ProjectTask("PetShop", "Implement Registration DTO", 4, true),
            new ProjectTask("PetShop", "Add GSTIN Validation", 2, true),
            new ProjectTask("PetShop", "Configure Kafka Events", 8, false),
            new ProjectTask("AnalyticalLab", "Chemical Stock Deduct API", 6, true),
            new ProjectTask("AnalyticalLab", "Requisition Approval Matrix", 12, false),
            new ProjectTask("StudentTracker", "Dockerize Spring Boot Container", 3, true)
        );

        // 1. Filter completed tasks and aggregate total hours
        int completedHours = tasks.stream()
            .filter(ProjectTask::completed)
            .mapToInt(ProjectTask::estimatedHours)
            .sum();

        // 2. Group tasks by module name
        Map<String, Long> taskCountByModule = tasks.stream()
            .collect(Collectors.groupingBy(ProjectTask::module, Collectors.counting()));

        System.out.println("Completed Tasks Effort: " + completedHours + " hours");
        System.out.println("Tasks Breakdown by Module:");
        taskCountByModule.forEach((mod, count) -> 
            System.out.println("  • " + mod + ": " + count + " tasks"));
    }
}`,
    output: `Completed Tasks Effort: 15 hours
Tasks Breakdown by Module:
  • PetShop: 3 tasks
  • AnalyticalLab: 2 tasks
  • StudentTracker: 1 tasks

Process finished with exit code 0`
  },
  {
    id: "oop-design-patterns",
    title: "OOP Polymorphism & Factory Pattern",
    category: "oop",
    categoryLabel: "OOP & Architecture",
    complexity: { time: "O(1)", space: "O(1)" },
    description: "Enterprise object-oriented design using interface contracts, abstraction, and dynamic factory instantiation.",
    explanation: [
      "Adheres to the Open/Closed Principle (OCP): new notification types can be added without modifying existing caller code.",
      "Decouples client business logic from concrete channel implementations (Email, SMS, WhatsApp).",
      "Core pattern implemented across Keltron notification microservice pipelines."
    ],
    code: `public class NotificationSystem {

    // Contract Interface
    public interface NotificationChannel {
        void send(String recipient, String message);
        String getChannelType();
    }

    public static class EmailChannel implements NotificationChannel {
        public void send(String to, String msg) {
            System.out.println("[EMAIL] Dispatching to " + to + " via SMTP: " + msg);
        }
        public String getChannelType() { return "EMAIL"; }
    }

    public static class WhatsAppChannel implements NotificationChannel {
        public void send(String to, String msg) {
            System.out.println("[WHATSAPP] API webhook sent to " + to + ": " + msg);
        }
        public String getChannelType() { return "WHATSAPP"; }
    }

    // Factory Provider
    public static class ChannelFactory {
        public static NotificationChannel getChannel(String type) {
            return switch (type.toUpperCase()) {
                case "EMAIL" -> new EmailChannel();
                case "WHATSAPP" -> new WhatsAppChannel();
                default -> throw new IllegalArgumentException("Unsupported channel: " + type);
            };
        }
    }

    public static void main(String[] args) {
        NotificationChannel email = ChannelFactory.getChannel("EMAIL");
        email.send("client@example.com", "Your Pet Shop Registration #KL-2026-904 is Approved");

        NotificationChannel wa = ChannelFactory.getChannel("WHATSAPP");
        wa.send("+919207591476", "Chemical stock requisition indent #441 issued");
    }
}`,
    output: `[EMAIL] Dispatching to client@example.com via SMTP: Your Pet Shop Registration #KL-2026-904 is Approved
[WHATSAPP] API webhook sent to +919207591476: Chemical stock requisition indent #441 issued

Process finished with exit code 0`
  },
  {
    id: "custom-exceptions",
    title: "Custom Exceptions & Transaction Rollback",
    category: "exceptions",
    categoryLabel: "Exception Handling",
    complexity: { time: "O(1)", space: "O(1)" },
    description: "Hierarchical unchecked business exceptions designed to trigger automatic @Transactional rollback in Spring.",
    explanation: [
      "In Spring Boot, standard checked exceptions do NOT automatically trigger database rollback unless explicitly declared.",
      "Extending RuntimeException ensures transactional rollbacks occur when unexpected invariant violations happen.",
      "Encapsulates meaningful error codes and debug context alongside human-readable messages."
    ],
    code: `public class ExceptionArchitecture {

    // Base Application Runtime Exception
    public static abstract class BusinessException extends RuntimeException {
        private final String errorCode;

        public BusinessException(String message, String errorCode) {
            super(message);
            this.errorCode = errorCode;
        }

        public String getErrorCode() {
            return errorCode;
        }
    }

    public static class InsufficientStockException extends BusinessException {
        public InsufficientStockException(String chemicalName, int available, int requested) {
            super(String.format("Chemical '%s' has only %d units remaining (requested %d)", 
                chemicalName, available, requested), "ERR_INSUFFICIENT_STOCK");
        }
    }

    public static void issueStock(String chemical, int available, int requested) {
        System.out.println("Attempting to deduct " + requested + " units of " + chemical + "...");
        if (requested > available) {
            throw new InsufficientStockException(chemical, available, requested);
        }
        System.out.println("Success: Deducted " + requested + " units. Remaining: " + (available - requested));
    }

    public static void main(String[] args) {
        try {
            issueStock("Hydrochloric Acid (AR Grade)", 10, 4);
            issueStock("Sodium Hydroxide Pellets", 2, 15);
        } catch (BusinessException ex) {
            System.err.println("TRANSACTION ROLLBACK TRIGGERED!");
            System.err.println("Error Code: " + ex.getErrorCode());
            System.err.println("Message: " + ex.getMessage());
        }
    }
}`,
    output: `Attempting to deduct 4 units of Hydrochloric Acid (AR Grade)...
Success: Deducted 4 units. Remaining: 6
Attempting to deduct 15 units of Sodium Hydroxide Pellets...
TRANSACTION ROLLBACK TRIGGERED!
Error Code: ERR_INSUFFICIENT_STOCK
Message: Chemical 'Sodium Hydroxide Pellets' has only 2 units remaining (requested 15)

Process finished with exit code 0`
  }
];

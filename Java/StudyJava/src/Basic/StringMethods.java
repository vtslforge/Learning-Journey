package Basic;

public class StringMethods {
    static void main() {
        String name = "Vatsalya singh";
        System.out.println(name.length());
        System.out.println(name.charAt(3)); // get that specific char at given index
        System.out.println(name.codePointAt(0)); // prints the Unicode of that index V = 86
        //noinspection ConstantValue
        System.out.println(name.contains("lya")); // true
        System.out.println(name.indexOf("a")); // first occurrence index = 1
        System.out.println(name.lastIndexOf("a")); // last occurrence index = 7
        System.out.println(name.substring(2)); // erase from index to end = tsalya singh
        System.out.println(name.substring(3, 6)); // output = sal
        System.out.println(name.replace("V", "Z"));

        String address = "   Bangalore, Karnataka, India   ";
        System.out.println(address.trim()); // remove the spaces of start and end not the spaces in between words
        System.out.println(address.strip()); // removes leading and trailing Unicode whitespace. better to use instead trim() both same

        String[] location = address.split(",");
        for (String loc : location) {
            System.out.println(loc);
            // Bangalore
            // Karnataka
            // India
        }

    }
} 

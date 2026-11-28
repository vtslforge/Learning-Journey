package BinarySearch;

public class Core {
    public static void main(String[] args) {
        int[] arr = { 9, 12, 12, 23, 26, 33, 33, 43, 45, 46, 54, 56, 63, 65, 75, 80, 98, 122, 221, 332, 874 };
        int target = 56;

        System.out.println(BinarySearch(arr, target));
    }

    static int BinarySearch(int[] arr, int target) {

        // here start means the first index of the array and end means the last index of
        // the array
        int start = 0;
        int end = arr.length - 1;

        // if start is less than or equal to end then we will keep searching for the
        // target in the array
        while (start <= end) {

            // here we are calculating the mid index of the array
            // example start = 0, end = 4, mid = 2
            int mid = start + (end - start) / 2;

            // the whole logic here is if target is less then then mid then mid -1 and if
            // target is greater then mid then mid + 1
            // -1 or +1 will make loop to search in the left or right side of the array
            if (target < arr[mid]) {
                end = mid - 1;
            } else if (target > arr[mid]) {
                start = mid + 1;
            } else {
                return mid;
            }
        }
        return -1;
    }
}

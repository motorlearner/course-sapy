import numpy as np
from otter.test_files import test_case

OK_FORMAT = False

name = "q1_LULW"
points = 10

@test_case(name="Check Array Values", success_message="NICE", failure_message="FAILED LUL", hidden=True)
def test_array_content(my_array):
    try:
        assert isinstance(my_array, np.ndarray), "Not a numpy array"
        assert my_array.shape == (10,), f"Expected 10 elements, got {my_array.shape[0]}"
        np.testing.assert_array_equal(my_array, np.arange(10))
        
    except AssertionError as e:
        msg = f"LUL YOU FAILED: {str(e)}"
        raise AssertionError(msg) from None 

@test_case(name="Check Hidden Requirements", hidden=False)
def test_dtype(my_array):
    # This test won't show details to the student if it fails (depending on config)
    assert my_array.dtype.kind in 'iu', "The array should contain integers"

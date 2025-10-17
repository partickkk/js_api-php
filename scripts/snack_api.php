<?php
$requestBody = file_get_contents('php://input');
$data = json_decode($requestBody, true);

header('Content-Type: application/json');

if(!isset($data['snackName']) || !isset($data['snackPrice']) || !isset($data['itemQuantity']) || !isset($data['cashAmount'])) {
    http_response_code(400);
    echo json_encode(['error' => 'You have empty input field(s)!']);
    exit;
}

$totalAmount = $data['snackPrice'] * $data['itemQuantity'];
    if($data['cashAmount'] < $totalAmount) {
        $missingFunds = $totalAmount - $data['cashAmount'];
        http_response_code(400);
        echo json_encode([
            'error' => 'Unsufficient funds!',
            'data' => [
                'snackName' => $data['snackName'],
                'itemQuantity' => $data['itemQuantity'],
                'cashAmount' => $data['cashAmount'],
                'totalAmount' => $totalAmount,
                'missingFunds' => $missingFunds
            ]
        ]);
        exit;
    } else {
        $change = $data['cashAmount'] - $totalAmount;
            echo json_encode([
                'success' => true,
                'data' => [
                    'snackName' => $data['snackName'],
                    'itemQuantity' => $data['itemQuantity'],
                    'cashAmount' => $data['cashAmount'],
                    'totalAmount' => $totalAmount,
                    'change' => $change
                ]
            ]);
            exit;
    }
http_response_code(500);
echo json_encode(['error' => 'Unexpected server error.']);
?>
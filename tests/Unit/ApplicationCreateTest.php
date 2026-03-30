<?php

namespace Tests\Unit;

use App\Services\Application\ApplicationCreateService;
use App\Repositories\Application\ApplicationRepository;
use App\Services\Application\ApplicationService;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Tests\TestCase;
use Mockery;

class ApplicationCreateTest extends TestCase
{
    /** @test */
    public function testCreateApplicationSuccess()
    {
        $mockApplicationRepository = Mockery::mock(ApplicationRepository::class);
        $mockApplicationService = Mockery::mock(ApplicationService::class);
        $mockRequest = Mockery::mock(Request::class);

        // Симулируем ситуацию, при которой валидация не проходит
        $mockRequest->shouldReceive('all')->andReturn(['text' => 'Test text', 'category' => 1]);

        $service = new ApplicationCreateService($mockApplicationRepository, $mockApplicationService);

            $result = $service->create($mockRequest);
        $this->assertTrue($result['success']);
    }
}
